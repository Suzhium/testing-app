import clsx from "clsx";
import countries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";
import { useAtom } from "jotai";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
// import { useSearchParams } from "react-router-dom";

import MapIcon from "@/assets/checkout/map_point.svg";
import { addressAtom } from "@/atoms/address";
import ShowIf from "@/components/show-if";
import { combineAddress } from "@/lib/address";
import type { AddressType } from "@/models/address";
import { useGetAddress } from "@/query/address/get-address";
import { useGetAddressDetail } from "@/query/address/get-address-detail";

import { env } from "@env";
import type { AddressModalType } from "../../desktop/sections/address/AddressModal";
import styles from "./Address.module.scss";
import AddressModal from "./address/AddressModal";

countries.registerLocale(enLocale);
const Address = () => {
  // State
  const [addresses, setAddresses] = useAtom(addressAtom);
  const [modalState, setModalState] = useState<AddressModalType>("HIDDEN");
  const [address, setAddress] = useState<AddressType | null>(null);

  // Hooks
  // const [searchParams, setSearchParams] = useSearchParams();

  // Query
  const getAddress = useGetAddressDetail();
  const getAddresses = useGetAddress();

  // Functions
  const openEdit = async (id: string) => {
    const response = await getAddress.mutateAsync({ id });
    setAddress(response.data);
    setModalState("EDIT");
  };

  const handleCloseModal = async (needToFetch = false) => {
    if (needToFetch) {
      const address = (await getAddresses.mutateAsync({})).data;
      if (address) {
        setAddresses(address);
      }
    }
    setAddress(null);
    setModalState("HIDDEN");
  };

  const closeSection = () => {
    // const newSearchParams = new URLSearchParams(searchParams);
    // newSearchParams.set("section", "");
    // setSearchParams(newSearchParams);

    window.location.replace(`${env.VITE_SSR_URL}/accounts?section=account_settings`);
  };

  return (
    <div className={styles.address}>
      <ShowIf condition={modalState !== "HIDDEN"}>
        <AddressModal address={address} state={modalState} onCloseModal={handleCloseModal} noOfAddresses={addresses.length} />
      </ShowIf>
      <ShowIf condition={modalState === "HIDDEN"}>
        <div className={styles.address__header}>
          <ArrowLeft onClick={closeSection} />
          <span>Delivery Address</span>
        </div>
        <div className={styles.address__list}>
          <ShowIf condition={addresses.length === 0}>
            <div className={styles.address__empty}>No address found</div>
          </ShowIf>
          <ShowIf condition={addresses.length > 0}>
            {addresses.map((address) => (
              <div key={address.id} className={clsx(styles.address__item, styles.item)}>
                <img className={styles.item__image} src={MapIcon} alt="pinpoint" />
                <div className={styles.item__detail}>
                  <div className={styles.item__content}>
                    <span className={styles.item__recipient}>{address.recipient}</span>
                    <span className={styles.item__phone}>
                      +{address.phone_country_code} {address.phone_number}
                    </span>
                  </div>
                  <div className={styles.item__addressSection}>
                    <span className={styles.item__address}>{combineAddress(address)}</span>
                    <span className={styles.item__address}>{address.address}</span>
                    <span className={styles.item__address}>{`${countries.getName(address.country, "en")}, ${address.postal_code}`}</span>
                  </div>
                  {address.is_default && <span className={styles.item__default}>Default</span>}
                </div>
                <button onClick={() => openEdit(address.id)} className={styles.item__edit} type="button">
                  Edit
                </button>
              </div>
            ))}
          </ShowIf>
        </div>
        <button onClick={() => setModalState("ADD")} type="button" className={styles.address__add}>
          Add Address
        </button>
      </ShowIf>
    </div>
  );
};

export default Address;
