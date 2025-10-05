import countries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";
import { useAtom } from "jotai";
import { ChevronRight, Plus } from "lucide-react";
import type { FC } from "react";

import MapPoint from "@/assets/checkout/map_point.svg";
import { tokenAtom } from "@/atoms";
import type { CheckoutProps } from "@/components/checkout/interface";
import ShowIf from "@/components/show-if";
import { combineAddress } from "@/lib/address";

import styles from "./Address.module.scss";

countries.registerLocale(enLocale);
const Address: FC<CheckoutProps> = (props) => {
  const { address, addresses, setModalState } = props;

  const [token] = useAtom(tokenAtom);

  return (
    <>
      <ShowIf condition={addresses && addresses.length === 0}>
        <div className={styles.address}>
          <div className={styles.address__add} onClick={() => setModalState("ADD")}>
            <Plus />
            <span>Add Address</span>
          </div>
        </div>
      </ShowIf>
      <ShowIf condition={!addresses || addresses.length > 0}>
        <div
          className={styles.address}
          onClick={() => {
            if (token.role === "user") {
              setModalState("LIST");
            }
          }}
        >
          <img alt="map point" className={styles.address__icon} src={MapPoint} />
          <div className={styles.address__content}>
            <ShowIf condition={addresses.length > 0}>
              <div className={styles.address__detail}>
                <span className={styles.address__name}>{address?.recipient}</span>
                <span className={styles.address__postCode}>
                  +{address?.phone_country_code} {address?.phone_number}
                </span>
              </div>
              <div className={styles.address__section}>
                <span className={styles.address__address}>{combineAddress(address)}</span>
                <span className={styles.address__address}>{address?.address}</span>
                <span className={styles.address__address}>{`${countries.getName(address?.country || "", "en")} ${address?.postal_code}`}</span>
              </div>
            </ShowIf>
          </div>
          <ShowIf condition={token.role === "user"}>
            <ChevronRight className={styles.address__chevron} />
          </ShowIf>
        </div>
      </ShowIf>
    </>
  );
};

export default Address;
