import clsx from "clsx";
import countries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";
import { useAtom } from "jotai";
import { useState } from "react";
import Modal from "react-modal";

import MapIcon from "@/assets/checkout/map_point.svg";
import { addressAtom } from "@/atoms/address";
import ShowIf from "@/components/show-if";
import { combineAddress } from "@/lib/address";
import type { AddressType } from "@/models/address";
import { useGetAddress } from "@/query/address/get-address";
import { useGetAddressDetail } from "@/query/address/get-address-detail";

import styles from "./Address.module.scss";
import AddressModal from "./address/AddressModal";

countries.registerLocale(enLocale);
export default function Address() {
  // State
  const [addresses, setAddresses] = useAtom(addressAtom);
  const [modalState, setModalState] = useState<"ADD" | "EDIT" | "HIDDEN">("HIDDEN");
  const [address, setAddress] = useState<AddressType | null>(null);

  // Query
  const getAddresses = useGetAddress();
  const getAddressDetail = useGetAddressDetail();

  // Functions
  const openEditModal = (id: string) => {
    getAddressDetail.mutateAsync({ id }).then((address) => {
      setModalState("EDIT");
      setAddress(address.data);
    });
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
  Modal.setAppElement("#root");

  return (
    <div className={styles.address}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Modal
          style={{
            content: {
              position: "static",
              padding: 0,
              height: "fit-content",
              width: "900px",
              overflow: "auto",
              maxHeight: "80vh",
              background: "#fff",
            },
            overlay: {
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            },
          }}
          isOpen={modalState !== "HIDDEN"}
        >
          <AddressModal onCloseModal={handleCloseModal} state={modalState} address={address} noOfAddresses={addresses.length} />
        </Modal>
      </div>

      <span className={styles.address__title}>Delivery Address</span>
      <div className={styles.address__list}>
        <ShowIf condition={!addresses || addresses.length === 0}>
          <div className={styles.address__empty}>No address found</div>
        </ShowIf>
        <ShowIf condition={addresses.length > 0}>
          {addresses.map((address) => (
            <div key={address.id} className={clsx(styles.address__item, styles.item)}>
              <img className={styles.item__image} src={MapIcon} alt="pinpoint" />
              <div className={styles.item__section}>
                <div className={styles.item__detail}>
                  <span className={styles.item__recipient}>{address.recipient}</span>
                  <span className={styles.item__number}>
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
              <button onClick={() => openEditModal(address.id)} className={styles.item__edit} type="button">
                Edit
              </button>
            </div>
          ))}
        </ShowIf>
      </div>
      <button onClick={() => setModalState("ADD")} type="button" className={styles.address__button}>
        Add Address
      </button>
    </div>
  );
}
