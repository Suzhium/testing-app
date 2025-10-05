import clsx from "clsx";
import countries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";
import { Plus, X } from "lucide-react";
import { useEffect } from "react";

import { combineAddress } from "@/lib/address";
import type { AddressType } from "@/models/address";

import styles from "./AddressList.module.scss";

interface AddressListProps {
  onEditAddress: (address: AddressType | null) => void;
  onCreateAddress: () => void;
  onCloseModal: () => void;
  address: AddressType | null;
  addresses: AddressType[];
  setAddress: (address: AddressType | null) => void;
  handleSave: () => void;
}

countries.registerLocale(enLocale);
export default function AddressList({
  onEditAddress,
  onCreateAddress,
  onCloseModal,
  address,
  setAddress,
  handleSave,
  addresses = [],
}: AddressListProps) {
  useEffect(() => {
    if (addresses.length === 1) {
      setAddress(addresses[0] as AddressType);
    }
  }, [addresses]);

  return (
    <div className={styles.addressModal}>
      <div className={styles.addressModal__list}>
        <div className={styles.addressModal__header}>
          <span>Select Address</span>
          <X onClick={onCloseModal} className={styles.addressModal__x} />
        </div>
        <div className={styles.addressList}>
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
                  <span className={styles.option__address}>{`${countries.getName(a.country, "en")}, ${a?.postal_code}`}</span>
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
          <button type="button" className={styles.addressList__addButton} onClick={onCreateAddress}>
            <Plus /> Add Address
          </button>
        </div>
        <div className={styles.addressModal__footer}>
          <button type="button" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
