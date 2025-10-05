import clsx from "clsx";
import { ArrowLeft, ArrowLeftIcon, PlusIcon } from "lucide-react";
import { useEffect } from "react";
import { toast } from "sonner";

import TrashIcon from "@/assets/address/trash_outline.svg";
import type { AddressModalType } from "@/components/account/desktop/sections/address/AddressModal";
import AddressModal from "@/components/account/mobile/section/address/AddressModal";
import { Button } from "@/components/common/button";
import ShowIf from "@/components/show-if";
import { combineAddress } from "@/lib/address";
import { formatMoney } from "@/lib/currency";
import type { AddressType } from "@/models/address";
import { useDeleteAddress } from "@/query/address/delete-address";
import { useGetAddress } from "@/query/address/get-address";

import type { CheckoutProps } from "../interface";
import styles from "./Checkout.module.scss";
import { Address, Items, Price, Promo } from "./components";
import CheckoutPayment from "./payment/CheckoutPayment";

const CheckoutMobile: React.FC<CheckoutProps> = (props) => {
  const {
    navigate,
    step,
    shop,
    currency,
    totalDiscount,
    address,
    addresses,
    setAddress,
    setAddresses,
    totalMembershipDiscount,
    totalPrice,
    onContinue,
    modalState,
    setModalState,
    setEditedAddress,
    editedAddress,
    updateShipping,
  } = props;

  const getAddresses = useGetAddress();
  const deleteAddress = useDeleteAddress();

  const handleCloseModal = async (needToFetch = false) => {
    setModalState("HIDDEN");

    if (needToFetch) {
      const address = (await getAddresses.mutateAsync({})).data;
      if (address.length > 0) {
        setAddresses(address);
      }
    }
  };

  const handleBack = async (needToFetch = false) => {
    setModalState("LIST");

    if (needToFetch) {
      const address = (await getAddresses.mutateAsync({})).data;
      if (address) {
        setAddresses(address);
      }
    }
    setEditedAddress(null);
  };

  const onEditAddress = (address: AddressType | null) => {
    setModalState("EDIT");
    setEditedAddress(address);
  };

  const onCreateAddress = () => {
    setEditedAddress(null);
    setModalState("ADD");
  };

  const onDeleteAddress = async () => {
    if (address?.id) {
      await deleteAddress.mutateAsync({ id: address?.id });
      toast.success("Address deleted", { position: "bottom-left" });
      handleBack(true);
    }
  };

  useEffect(() => {
    if (addresses.length === 1) {
      setAddress(addresses[0] as AddressType);
    }
  }, [addresses]);

  useEffect(() => {
    if (addresses.length === 0) {
      setAddress(null);
    } else if (addresses.length > 0 && !!addresses[0]) {
      setAddress(addresses[0]);
    }
  }, []);

  return (
    <>
      <ShowIf condition={modalState === "ADD"}>
        <div className={styles.checkout__address_modal_container}>
          <AddressModal
            address={null}
            state={modalState as AddressModalType}
            onCloseModal={handleBack}
            customHeader={
              <div className={styles.addressModal__header1}>
                <ArrowLeftIcon onClick={() => handleBack(true)} />
                <span>Add Address</span>
              </div>
            }
          />
        </div>
      </ShowIf>

      <ShowIf condition={modalState === "EDIT"}>
        <div className={styles.checkout__address_modal_container}>
          <AddressModal
            address={editedAddress}
            state={modalState as AddressModalType}
            onCloseModal={handleBack}
            customHeader={
              <div className={styles.addressModal__header1}>
                <ArrowLeftIcon onClick={() => handleBack(true)} />
                <span>Edit Address</span>
                <img onClick={onDeleteAddress} src={TrashIcon} alt="delete" />
              </div>
            }
          />
        </div>
      </ShowIf>

      <ShowIf condition={modalState === "LIST"}>
        <div className={styles.checkout__address_modal_container}>
          <div className={styles.addressModal__header}>
            <ArrowLeftIcon
              onClick={() => {
                handleCloseModal(true);
                updateShipping(address);
              }}
            />
            <span>Select Address</span>
          </div>

          <ShowIf condition={addresses.length === 0}>
            <div className={styles.addressList__empty}>
              <span>No address found</span>
            </div>
          </ShowIf>

          <div>
            {addresses.map((a) => (
              <div key={a.id} onClick={() => setAddress(a)} className={clsx(styles.addressList__option, styles.option)}>
                <div className={clsx(styles.option__radio, address?.id === a.id && styles.option__active)} />
                <div className={styles.option__content}>
                  <div className={styles.option__detail}>
                    <span className={styles.option__name}>{a.recipient}</span>
                    <span className={styles.option__postalCode}>
                      +{a.phone_country_code} {a.phone_number}
                    </span>
                  </div>
                  <div className={styles.option__section}>
                    <span className={styles.option__address}>{combineAddress(a)}</span>
                    <span className={styles.option__address}>{a?.address}</span>
                    <ShowIf condition={a.is_default}>
                      <span className={styles.option__default}>Default</span>
                    </ShowIf>
                    <span />
                  </div>
                </div>
                <button
                  type="button"
                  className={styles.option__edit}
                  onClick={(e) => {
                    e.stopPropagation();
                    onEditAddress(a);
                  }}
                >
                  Edit
                </button>
              </div>
            ))}
          </div>
          <div className={styles.addressList__footer}>
            <Button type="button" variant="outlined" className={styles.addressList__addButton} onClick={onCreateAddress}>
              <PlusIcon /> Add Address
            </Button>
          </div>
        </div>
      </ShowIf>

      <ShowIf condition={modalState === "HIDDEN"}>
        <div className={styles.checkout__header}>
          <ArrowLeft onClick={() => navigate("/cart")} />
          <span>Checkout</span>
        </div>
        <ShowIf condition={step === "DELIVERY"}>
          <Address {...props} />
          <Items products={shop.cart?.products || []} shop={shop} />
          <Promo {...props} />
          <Price {...props} />
          <div className={styles.space_my_36} />
          <div className={styles.checkout__footer}>
            <div className={styles.checkout__total}>
              <span>Total</span>
              <div className={styles.checkout__total_container}>
                <span className={styles.checkout__price}>
                  {currency}
                  {formatMoney(totalPrice, shop.shopPolicy)}
                </span>
                <ShowIf condition={Math.abs(totalDiscount) + Math.abs(totalMembershipDiscount) > 0}>
                  <span className={styles.checkout__total_discount}>
                    Saved {currency}
                    {formatMoney(Math.abs(totalDiscount) + Math.abs(totalMembershipDiscount), shop.shopPolicy)}
                  </span>
                </ShowIf>
              </div>
            </div>
            <button disabled={addresses.length === 0 || !address} type="button" onClick={onContinue} className={styles.checkout__continueButton}>
              Continue to Payment
            </button>
          </div>
        </ShowIf>
        <ShowIf condition={step === "PAYMENT"}>
          <CheckoutPayment {...props} />
        </ShowIf>
      </ShowIf>
    </>
  );
};

export default CheckoutMobile;
