import ReactPaginate from "react-paginate";

import ShowIf from "@/components/show-if";

import type { ShopProps } from "../../interface";
import Product from "./Product";
import styles from "./ProductList.module.scss";

const ProductList: React.FC<ShopProps> = (props) => {
  const { shop, onUpdatePage } = props;

  return (
    <div className={styles.productList}>
      <ShowIf condition={shop.productList.length > 0}>
        <div className={styles.productList__products}>
          {shop.productList.map((product) => (
            <Product key={product.id} {...props} product={product} />
          ))}
        </div>
      </ShowIf>
      <ShowIf condition={shop.productList.length === 0}>
        <div className={styles.productList__empty_container}>
          <div className={styles.productList__empty_image}>
            <img src="/assets/il-no-product.webp" alt="No Products" />
          </div>
          <div className={styles.productList__empty_title}>No Products Match Your Filters</div>
          <div className={styles.productList__empty_subtitle}>Try adjusting the filters or clearing some to find more options.</div>
        </div>
      </ShowIf>
      <ReactPaginate
        pageClassName={styles.productList__page}
        activeClassName={styles.productList__active}
        containerClassName={styles.productList__container}
        breakLabel="..."
        nextLabel=""
        previousLabel=""
        pageCount={shop.productPagination.total_page}
        onPageChange={(event) => onUpdatePage(event.selected + 1)}
        renderOnZeroPageCount={null}
      />
    </div>
  );
};

export default ProductList;
