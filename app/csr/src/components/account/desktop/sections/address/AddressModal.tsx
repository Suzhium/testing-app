import { zodResolver } from "@hookform/resolvers/zod";
import { Autocomplete, GoogleMap, useJsApiLoader } from "@react-google-maps/api";
import type { Libraries } from "@react-google-maps/api";
import clsx from "clsx";
import { useAtom } from "jotai";
import { ArrowLeft, X } from "lucide-react";
import { type ChangeEvent, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import { toast } from "sonner";
import { useDebounceCallback } from "usehooks-ts";

import { browserIdAtom, shopAtom, tokenAtom, userAtom } from "@/atoms";
import { addressAtom } from "@/atoms/address";
import { countryAtom, countryCodeAtom } from "@/atoms/country";
import { Button } from "@/components/common/button";
import ShowIf from "@/components/show-if";
import { combineAddress } from "@/lib/address";
import { type iPhoneNumberCodes, phoneNumberMap } from "@/lib/phone-number";
import type { IPaymentPutCurrentCartDiscountRequest, IPaymentPutCurrentCartProductRequest, IPaymentPutCurrentCartShippingRequest } from "@/models";
import type { AddressType, IAddressSchema } from "@/models/address";
import { AddressSchema } from "@/models/address";
import { usePaymentPutCurrentCartQuery, useUserLoginV2Mutation } from "@/query";
import { useCreateAddress } from "@/query/address/create-address";
import { useDeleteAddress } from "@/query/address/delete-address";
import { useUpdateAddress } from "@/query/address/update-address";
import { env } from "@env";

import styles from "./AddressModal.module.scss";

export type AddressModalType = "LIST" | "ADD" | "EDIT" | "HIDDEN" | "GUEST";

interface addressModalProps {
  state: AddressModalType;
  address?: AddressType | null;
  onCloseModal: (needToFetch?: boolean) => void;
  noOfAddresses?: number;
}

const defaultCenter = {
  lat: 1.2844764613141757,
  lng: 103.84492035553217,
};

const mapContainerStyle = {
  width: "100%",
  height: "100%",
};

const mapOptions: google.maps.MapOptions = {
  mapId: env.VITE_MAP_ID,
  zoomControl: true,
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: false,
};

const libraries: Libraries = ["places", "marker"];

export default function AddressModal({ state, onCloseModal, address, noOfAddresses = 0 }: addressModalProps) {
  // States
  const [errorMessage, setErrorMessage] = useState({ email: "" });
  const [mapZoom, setMapZoom] = useState(5);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [geocoder, setGeocoder] = useState<google.maps.Geocoder | null>(null);
  const [autocomplete, setAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);
  const [placeDetails, setPlaceDetails] = useState<google.maps.places.PlaceResult | null>(null);
  const [marker, setMarker] = useState<google.maps.marker.AdvancedMarkerElement | null>(null);
  const [profile, setProfile] = useAtom(userAtom);
  const [countryCodes] = useAtom(countryCodeAtom);
  const [countries] = useAtom(countryAtom);
  const [, setAddresses] = useAtom(addressAtom);
  const [browserId] = useAtom(browserIdAtom);
  const [, setToken] = useAtom(tokenAtom);
  const [shop, setShop] = useAtom(shopAtom);
  const [isLoading, setIsLoading] = useState(false);

  // Hooks
  const navigate = useNavigate();
  const form = useForm<IAddressSchema>({
    resolver: zodResolver(AddressSchema),
    defaultValues: {
      recipient: address?.recipient,
      phone_country_code:
        state === "ADD" || state === "GUEST"
          ? (profile.preferences.SELECTED_PHONE_COUNTRY_CODE as iPhoneNumberCodes)
          : (address?.phone_country_code as iPhoneNumberCodes),
      phone_number: address?.phone_number,
      address: address?.address,
      coordinates: address?.coordinates,
      unit_number: address?.unit_number,
      building_name: address?.building_name,
      postal_code: address?.postal_code,
      is_default: address?.is_default,
    },
  });
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: libraries,
  });
  const [mapCenter, setMapCenter] = useState<{ lat: number; lng: number }>(defaultCenter);

  // Queries
  const createAddress = useCreateAddress();
  const updateAddress = useUpdateAddress();
  const deleteAddress = useDeleteAddress();
  const login = useUserLoginV2Mutation();
  const paymentPutCurrentCart = usePaymentPutCurrentCartQuery();

  // Functions
  const handleRecreateCart = async (addresses: AddressType[]) => {
    const products: IPaymentPutCurrentCartProductRequest[] = [];
    const discount: IPaymentPutCurrentCartDiscountRequest[] = [];
    const shipping: IPaymentPutCurrentCartShippingRequest[] = [];

    for (const product of shop.cart?.products ?? []) {
      if (product.country !== profile.preferences.SELECTED_COUNTRY) continue;
      products.push({
        product_id: product.product_id,
        price_id: product.price_id,
        quantity: product.quantity,
      });
    }

    for (const d of shop.cart?.discounts ?? []) {
      discount.push({ code: d.code });
    }

    if (addresses.length > 0 && !!addresses[0]) {
      shipping.push({
        name: addresses[0].recipient,
        amount_cents: shop.shopPolicy?.shipping_fee_cents ?? 0,
        currency: shop.shopPolicy?.currency ?? "",
        address_line1: combineAddress(addresses[0]),
        address_line2: addresses[0].address,
        address_line3: "",
        coordinates: addresses[0].coordinates,
        country: addresses[0].country ?? "",
        postal_code: addresses[0].postal_code,
        recipient: addresses[0].recipient,
        phone_number: `+${addresses[0].phone_country_code} ${addresses[0].phone_number}`,
      });
    }

    const cart = await paymentPutCurrentCart.mutateAsync({ discount, products, shipping });
    setShop(async (prev) => {
      const resolvedShop = await Promise.resolve(prev);

      return {
        ...resolvedShop,

        cart: cart.data ?? null,
      };
    });
  };

  const checkEmail = async (email: string) => {
    setErrorMessage({
      email: "",
    });
    if (email === "") {
      return;
    }
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
      setErrorMessage({
        email: "Enter a valid email with the format: example@zorahealth.com",
      });
      return;
    }
  };

  const debouncedEmailCheck = useDebounceCallback(checkEmail, 500);

  const onMapLoad = async (mapInstance: google.maps.Map) => {
    setMap(mapInstance);
    const country = countries.find((country) => country.value === profile.preferences.SELECTED_COUNTRY)?.label;
    if (window.google) {
      const newGeoCoder = new window.google.maps.Geocoder();
      const response = await newGeoCoder.geocode({
        address: country,
      });

      setMapCenter({
        lat: response.results[0]?.geometry.location.lat() || defaultCenter.lat,
        lng: response.results[0]?.geometry.location.lng() || defaultCenter.lng,
      });
      setGeocoder(newGeoCoder);
    }

    if (state === "EDIT" && address?.coordinates) {
      const coordinates = address.coordinates.split(",");
      setMapCenter({
        lat: Number.parseFloat(coordinates[0] || ""),
        lng: Number.parseFloat(coordinates[1] || ""),
      });
      setMapZoom(17);
      createAdvancedMarker({
        lat: Number.parseFloat(coordinates[0] || ""),
        lng: Number.parseFloat(coordinates[1] || ""),
      });
    }
  };

  const onClose = () => {
    setMap(null);
    onCloseModal(true);
  };

  const onAutoCompleteLoad = (autocompleteInstance: google.maps.places.Autocomplete) => {
    setAutocomplete(autocompleteInstance);
  };

  const onPlaceChanged = () => {
    if (autocomplete !== null) {
      const place = autocomplete.getPlace();
      form.setValue("address", place.formatted_address || "");
      form.setValue("coordinates", `${place.geometry?.location?.lat()},${place.geometry?.location?.lng()}`);
      form.setValue("postal_code", place.address_components?.find((component) => component.types.includes("postal_code"))?.long_name || "");
      setPlaceDetails(place);

      if (place.geometry?.location) {
        const newLocation = {
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng(),
        };
        setMapCenter(newLocation);
        setMapZoom(17);
        createAdvancedMarker(newLocation);
      }
    }
  };

  const createAdvancedMarker = (position: { lat: number; lng: number }) => {
    if (map && window.google) {
      if (marker) {
        marker.map = null;
      }

      try {
        const { AdvancedMarkerElement } = window.google.maps.marker;

        const newMarker = new AdvancedMarkerElement({
          map,
          position,
          title: placeDetails?.formatted_address || "Selected location",
          gmpDraggable: true,
        });

        newMarker.addListener("dragend", (_event: React.DragEvent) => {
          const position = newMarker.position;
          const latLng = {
            lat: position?.lat as number,
            lng: position?.lng as number,
          };
          setMapCenter(latLng);
          getPlaceDetailsFromLatLng(latLng);
        });
        setMarker(newMarker);
      } catch (_error) {}
    }
  };

  const getPlaceDetailsFromLatLng = async (latLng: {
    lat: number;
    lng: number;
  }) => {
    if (!geocoder) return;

    try {
      const response = await geocoder.geocode({ location: latLng });
      if (response.results[0]) {
        const place = response.results[0];
        form.setValue("address", place.formatted_address || "");
        form.setValue("building_name", "");
        form.setValue("coordinates", `${place.geometry?.location?.lat()},${place.geometry?.location?.lng()}`);
        if (profile.preferences.SELECTED_COUNTRY !== "HKG") {
          form.setValue(
            "postal_code",
            (place.address_components?.length && place.address_components[place.address_components.length - 1]?.long_name) || "",
          );
        }

        setPlaceDetails({
          formatted_address: place.formatted_address,
          place_id: place.place_id,
          geometry: {
            location: {
              ...placeDetails?.geometry?.location,
              lat: () => latLng.lat,
              lng: () => latLng.lng,
              equals: () => true,
              toJSON: () => JSON.parse("{}"),
              toUrlValue: () => "",
            },
          },
          address_components: place.address_components,
        });
      }
    } catch (_error) {}
  };

  const onSubmit = async (values: IAddressSchema) => {
    setIsLoading(true);
    try {
      if (state === "GUEST") {
        const addresses = [
          {
            id: browserId,
            phone_country_code: values.phone_country_code,
            phone_number: values.phone_number,
            city: "",
            address: values.address,
            unit_number: values.unit_number || "",
            building_name: values.building_name || "",
            country: profile.preferences.SELECTED_COUNTRY,
            postal_code: values.postal_code || "",
            recipient: values.recipient,
            is_default: true,
            coordinates: values.coordinates,
          },
        ];
        setAddresses(addresses);

        const data = await login.mutateAsync({
          browser_id: browserId,
          guest_email: values.email,
        });

        await setToken({
          accessToken: data.data.access_token,
          refreshToken: data.data.refresh_token,
          expiresAt: data.data.expires_at,
          issuedAt: data.data.issued_at,
          isAuthenticated: true,
          isInitialized: true,
          role: "guest",
        });

        await setProfile({
          ...profile,
          email: values.email || "",
        });

        // Recreate the cart
        await handleRecreateCart(addresses);

        navigate("/checkout");
        return;
      }
      if (state === "ADD") {
        await createAddress.mutateAsync({
          ...values,
          country: profile.preferences.SELECTED_COUNTRY,
        });
        toast.success("Address added", { position: "bottom-left" });
        onCloseModal(true);
        return;
      }
      if (address?.id) {
        await updateAddress.mutateAsync({
          ...values,
          id: address?.id,
          country: address.country,
        });
      }
      toast.success("Address updated", { position: "bottom-left" });
      onCloseModal(true);
    } catch {
    } finally {
      setIsLoading(false);
    }
  };

  const onDeleteAddress = async () => {
    if (address?.id) {
      await deleteAddress.mutateAsync({ id: address?.id });
      toast.success("Address deleted", { position: "bottom-left" });
      onCloseModal(true);
    }
  };

  const handlePhoneNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.length > phoneNumberMap[form.getValues("phone_country_code")] && value.length > form.getValues("phone_number").length) {
      return;
    }
    form.setValue("phone_number", value);
  };

  useEffect(() => {
    if (state !== "GUEST") {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  });

  return (
    <div className={clsx(styles.addressModal, state === "GUEST" && styles.addressModal__guest)}>
      <div className={styles.addressModal__map}>
        {isLoaded && (
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            center={mapCenter}
            zoom={mapZoom}
            onLoad={onMapLoad}
            options={mapOptions}
            onUnmount={() => setMap(null)}
          />
        )}
      </div>
      <div className={clsx(styles.addressModal__form, styles.form)}>
        <div className={clsx(styles.form__header, state === "GUEST" && styles.form__guestHeader)}>
          <ShowIf condition={state === "GUEST"}>
            <ArrowLeft onClick={() => navigate(-1)} />
            <span>Contact Information</span>
          </ShowIf>
          <ShowIf condition={state !== "GUEST"}>
            <span>{state === "ADD" ? "Add Address" : "Edit Address"}</span>
            <X onClick={onClose} className={styles.addressModal__x} />
          </ShowIf>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className={styles.form__content}>
          <div className={styles.form__inputs}>
            <ShowIf condition={state === "GUEST"}>
              <Controller
                name="email"
                control={form.control}
                render={({ field }) => (
                  <>
                    <div className={clsx(styles.form__input, form.getValues("email") && styles.form__input__filled)}>
                      <input
                        {...field}
                        onChange={(e) => {
                          field.onChange(e);
                          debouncedEmailCheck(e.target.value);
                        }}
                      />
                      <label htmlFor="email">Email</label>
                    </div>
                    <span className={styles.form__error}>{errorMessage.email}</span>
                  </>
                )}
              />
              <span className={styles.form__title}>Delivery Address</span>
            </ShowIf>
            <Controller
              name="recipient"
              control={form.control}
              render={({ field }) => (
                <div className={clsx(styles.form__input, form.getValues("recipient") && styles.form__input__filled)}>
                  <input {...field} />
                  <label htmlFor="recipient">Recipient Name</label>
                </div>
              )}
            />
            <div className={styles.form__section}>
              <div>
                <Controller
                  name="phone_country_code"
                  control={form.control}
                  render={({ field }) => (
                    <div className={clsx(styles.form__input, styles.form__countryCode)}>
                      <Select
                        ref={field.ref}
                        name="phone_country_code"
                        value={countryCodes.find((countryCode) => countryCode.value === field.value)}
                        options={countryCodes}
                        classNames={{
                          singleValue: () => `${styles.form__selectPlaceholder}`,
                          placeholder: () => `${styles.form__selectPlaceholder}`,
                          control: () => `${styles.form__select} ${styles.form__selectContainer} ${styles.form__countryCode}`,
                          valueContainer: () => `${styles.form__select} ${styles.form__countryCode}`,
                          indicatorsContainer: () => `${styles.form__select}`,
                        }}
                        components={{
                          IndicatorSeparator: () => null,
                        }}
                        onChange={(data) => field.onChange(data?.value)}
                        placeholder={"Country"}
                        isClearable={false}
                        isSearchable={false}
                      />
                    </div>
                  )}
                />
                <Controller
                  name="phone_number"
                  control={form.control}
                  render={({ field }) => (
                    <div className={clsx(styles.form__input, form.getValues("phone_number") && styles.form__input__filled)}>
                      <input {...field} type="number" onChange={handlePhoneNumberChange} />
                      <label htmlFor="phone_number">Phone Number</label>
                    </div>
                  )}
                />
              </div>
              <span className={styles.form__description}>We'll contact this number if we need to contact you about your delivery.</span>
            </div>
            {isLoaded && (
              <Controller
                name="address"
                control={form.control}
                render={({ field }) => {
                  return (
                    <Autocomplete
                      onLoad={onAutoCompleteLoad}
                      onPlaceChanged={onPlaceChanged}
                      restrictions={{
                        country: [profile.preferences.SELECTED_COUNTRY],
                      }}
                    >
                      <div className={clsx(styles.form__input, form.getValues("address") && styles.form__input__filled)}>
                        <input
                          placeholder=""
                          {...field}
                          onChange={(e) => {
                            form.setValue("coordinates", "");
                            field.onChange(e);
                          }}
                        />

                        <label htmlFor="Address">Address</label>
                      </div>
                    </Autocomplete>
                  );
                }}
              />
            )}
            <Controller
              name="unit_number"
              control={form.control}
              render={({ field }) => (
                <div className={clsx(styles.form__input, form.getValues("unit_number") && styles.form__input__filled)}>
                  <input {...field} />
                  <label htmlFor="unit_number">Unit Number</label>
                </div>
              )}
            />
            <Controller
              name="building_name"
              control={form.control}
              render={({ field }) => (
                <div className={clsx(styles.form__input, form.getValues("building_name") && styles.form__input__filled)}>
                  <input {...field} />
                  <label htmlFor="building_name">Building Name</label>
                </div>
              )}
            />
            <Controller
              name="postal_code"
              control={form.control}
              render={({ field }) => (
                <div className={clsx(styles.form__input, form.getValues("postal_code") && styles.form__input__filled)}>
                  <input {...field} />
                  <label htmlFor="postal_code">Postal/ZIP Code</label>
                </div>
              )}
            />
          </div>
          <Controller
            name="is_default"
            control={form.control}
            render={({ field }) => (
              <div className={styles.form__default}>
                <input
                  checked={state === "GUEST" || noOfAddresses === 0 || field.value || false}
                  disabled={noOfAddresses === 0}
                  onChange={(e) => field.onChange(e.target.checked)}
                  type="checkbox"
                  id="is_default_address"
                />
                <label htmlFor="is_default_address">Set as default delivery address</label>
              </div>
            )}
          />
          <div className={styles.form__footer}>
            {state === "EDIT" && (
              <button onClick={onDeleteAddress} className={styles.form__delete} type="button">
                Delete Address
              </button>
            )}
            <Button className={styles.form__button} loading={isLoading} type="submit" size="lg">
              <ShowIf condition={state === "ADD" || state === "GUEST"}>Save</ShowIf>
              <ShowIf condition={state === "EDIT"}>Save Changes</ShowIf>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
