import empty from "@/assets/shop/empty_state.svg";
import ShowIf from "@/components/show-if";
import type { ShopProps } from "../interface";
import { Filters, ProductList } from "./List";
import styles from "./Shop.module.scss";

const ShopDesktop: React.FC<ShopProps> = (props) => {
  const { shop } = props;

  return (
    <div className={styles.shop}>
      <div className={styles.shop__container}>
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
          <Filters {...props} />
          <ProductList {...props} />
        </ShowIf>
      </div>
    </div>
  );
};

export default ShopDesktop;
