import countries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";
import { useAtom } from "jotai";
import { ChevronRight, Plus } from "lucide-react";
import { type FC, useEffect, useState } from "react";
import Modal from "react-modal";

import MapIcon from "@/assets/checkout/map_point.svg";
import { tokenAtom } from "@/atoms";
import AddressModal, { type AddressModalType } from "@/components/account/desktop/sections/address/AddressModal";
import type { CheckoutProps } from "@/components/checkout/interface";
import ShowIf from "@/components/show-if";
import { combineAddress } from "@/lib/address";
import type { AddressType } from "@/models/address";
import { useGetAddress } from "@/query/address/get-address";

import styles from "./Address.module.scss";
import { AddressList } from "./Modal";

countries.registerLocale(enLocale);
const Address: FC<CheckoutProps> = (props) => {
  const { addresses, modalState, setAddresses, setModalState, setAddress, address, updateShipping, editedAddress, setEditedAddress } = props;
  const [temporaryAddress, setTemporaryAddress] = useState<AddressType | null>(address);

  const [token] = useAtom(tokenAtom);

  useEffect(() => {
    setTemporaryAddress(address);
  }, [address]);

  const getAddresses = useGetAddress();

  const handleCloseModal = async (needToFetch = false) => {
    setModalState("HIDDEN");

    if (needToFetch) {
      const address = (await getAddresses.mutateAsync({})).data;
      if (address) {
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
  };

  const handleSave = async () => {
    updateShipping(temporaryAddress);
    setAddress(temporaryAddress);
    handleCloseModal();
  };

  useEffect(() => {
    if (!addresses || addresses.length === 0) {
      setAddress(null);
    } else if (addresses.length > 0 && !!addresses[0]) {
      setAddress(addresses[0]);
    }
  }, []);

  return (
    <>
      <Modal
        style={{
          content: {
            height: "700px",
            width: "900px",
            top: "calc(50vh - 350px)",
            left: "calc(50vw - 450px)",
            borderRadius: "8px",
            padding: 0,
            position: "fixed",
          },
        }}
        isOpen={modalState === "ADD" || modalState === "EDIT"}
      >
        <AddressModal address={modalState === "ADD" ? null : editedAddress} state={modalState as AddressModalType} onCloseModal={handleBack} />
      </Modal>
      <Modal
        style={{
          content: {
            height: "700px",
            width: "900px",
            top: "calc(50vh - 350px)",
            left: "calc(50vw - 450px)",
            borderRadius: "8px",
            padding: 0,
            position: "fixed",
          },
        }}
        isOpen={modalState === "LIST"}
      >
        <AddressList
          addresses={addresses}
          address={temporaryAddress}
          setAddress={setTemporaryAddress}
          onEditAddress={(address) => {
            setModalState("EDIT");
            setEditedAddress(address);
          }}
          onCreateAddress={() => {
            setModalState("ADD");
          }}
          onCloseModal={handleCloseModal}
          handleSave={handleSave}
        />
      </Modal>
      <ShowIf condition={!addresses || addresses.length === 0}>
        <div className={styles.address__add} onClick={() => setModalState("ADD")}>
          <Plus />
          <span>Add Address</span>
        </div>
      </ShowIf>
      <ShowIf condition={addresses && addresses.length > 0}>
        <div
          onClick={() => {
            if (token.role === "user") {
              setModalState("LIST");
            }
          }}
          className={styles.address}
          style={{
            cursor: token.role === "user" ? "default" : "default",
          }}
        >
          <span className={styles.address__header}>Delivery Address</span>
          <div className={styles.address__container}>
            <ShowIf condition={!!address}>
              <img src={MapIcon} alt="map" />
              <div className={styles.address__details}>
                <div className={styles.address__recipient}>
                  <span className={styles.address__name}>{address?.recipient}</span>
                  <span className={styles.address__postcode}>
                    +{address?.phone_country_code} {address?.phone_number}
                  </span>
                </div>
                <div>
                  <span className={styles.address__street}>{combineAddress(address)}</span>
                  <span className={styles.address__street}>{address?.address}</span>
                  <span className={styles.address__street}>{`${countries.getName(address?.country || "", "en")}, ${address?.postal_code}`}</span>
                </div>
              </div>
              <ShowIf condition={token.role === "user"}>
                <ChevronRight className={styles.address__chevron} />
              </ShowIf>
            </ShowIf>
          </div>
        </div>
      </ShowIf>
    </>
  );
};

export default Address;
