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
    <div className={clsx(styles.shop__filters, styles.filters)}>
      <div className={styles.filters__header}>
        <span>Filter by</span>
      </div>

      <div key="life-stage-filters" className={clsx(styles.filters__filter, styles.filter)}>
        <span className={styles.filter__title}>Life Stage</span>
        {!!lifeStageFilters &&
          lifeStageFilters
            .filter((item) => item.title !== "All")
            .map((item) => (
              <label key={item.title} className={styles.filter__checkbox}>
                <input type="checkbox" checked={shop?.filters?.lifeStage === item.value} onChange={() => onUpdateFilter("lifeStage", item.value)} />
                {item.title}
              </label>
            ))}
      </div>

      <div key="product-type-filters" className={clsx(styles.filters__filter, styles.filter)}>
        <span className={styles.filter__title}>Product Type</span>
        {!!productTypeFilters &&
          productTypeFilters.map((item) => (
            <label key={item.title} className={styles.filter__checkbox}>
              <input type="checkbox" checked={shop?.filters?.productType === item.value} onChange={() => onUpdateFilter("productType", item.value)} />
              {item.title}
            </label>
          ))}
      </div>
    </div>
  );
};

export default Filters;
