import clsx from "clsx";

import type { ShopProps } from "../../interface";
import styles from "./Filters.module.scss";

const Filters: React.FC<ShopProps> = (props) => {
  const { shop, onUpdateFilter } = props;

  const lifeStageFilters = shop.availableFilters.lifeStage;
  let productTypeFilters = shop.availableFilters.productType;
  const othersFilter = productTypeFilters.find((filter) => filter.value === "Others");
  if (othersFilter) {
    productTypeFilters = productTypeFilters.filter((filter) => filter.value !== "Others");
    productTypeFilters.push(othersFilter);
  }

  return (
    <div className={styles.filters}>
      <div className={clsx(styles.filters__lifeStage, styles.lifeStage)}>
        {lifeStageFilters.map((lifeStage) => (
          <span
            key={lifeStage.value}
            onClick={() => onUpdateFilter("lifeStage", lifeStage.value)}
            className={clsx(styles.lifeStage__item, shop?.filters?.lifeStage === lifeStage.value && styles.lifeStage__active)}
          >
            {lifeStage.title}
          </span>
        ))}
      </div>
      <div className={clsx(styles.filters__productType, styles.productType)}>
        {productTypeFilters.map((productType) => (
          <span
            key={productType.value}
            onClick={() => onUpdateFilter("productType", productType.value)}
            className={clsx(styles.productType__item, shop?.filters?.productType === productType.value && styles.productType__active)}
          >
            {productType.title}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Filters;
