import { useEffect } from "react";

import empty from "@/assets/shop/empty_state.svg";
import BagIcon from "@/components/icons/bag";
import ShowIf from "@/components/show-if";

import { ArrowLeftIcon } from "lucide-react";
import type { ShopProps } from "../interface";
import styles from "./Shop.module.scss";
import { Filters, ProductList } from "./list";

const ShopMobile: React.FC<ShopProps> = (props) => {
  const { navigate, shop } = props;

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, []);

  return (
    <div className={styles.shop}>
      <div className={styles.shop__navbar}>
        <div className={styles.shop__header}>
          <button type="button" style={{ all: "unset" }} onClick={() => navigate(-1)}>
            <ArrowLeftIcon style={{ color: "#46484d", width: 22, height: 22 }} />
          </button>
          <span className={styles.shop__title}>Shop</span>
          <ShowIf condition={shop.productList.length === 0}>
            <div />
          </ShowIf>
          <ShowIf condition={shop.productList.length > 0}>
            <div className={styles.shop__cart}>
              <BagIcon onClick={() => navigate("/cart")} />
              <ShowIf condition={!!((shop.cart?.products?.length ?? 0) > 0)}>
                <span className={styles.shop__bubble}>{(shop.cart?.products?.length ?? 0) > 9 ? "9+" : (shop.cart?.products?.length ?? 0)}</span>
              </ShowIf>
            </div>
          </ShowIf>
        </div>
        <Filters {...props} />
      </div>
      <ShowIf condition={shop.productList.length === 0 && !shop.filters.lifeStage && !shop.filters.productType}>
        <div className={styles.shop__empty_container}>
          <img src={empty} alt="Empty state" className={styles.shop__empty_image} />
          <div className={styles.shop__empty_title}>Our shop is almost here!</div>
          <div className={styles.shop__empty_subtitle}>
            Our shop will soon be stocked with products to support your journey through every life stage. Stay tuned—launching soon!
          </div>
        </div>
      </ShowIf>
      <ShowIf condition={shop.productList.length > 0 || !!shop.filters.lifeStage || !!shop.filters.productType}>
        <ProductList {...props} />
      </ShowIf>
    </div>
  );
};

export default ShopMobile;
