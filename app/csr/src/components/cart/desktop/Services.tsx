import type { CartProps } from "../interface";
import Item from "./Item";
import styles from "./Services.module.scss";

export default function Services({ services, handleAddToCart, handleDeleteFromCart, shop }: CartProps) {
  return (
    <div className={styles.services}>
      <span className={styles.services__title}>Services</span>
      <div>
        {services.map((service, index) => {
          const isLast = index === services.length - 1;

          return (
            <Item
              key={service.id}
              item={service}
              isLast={isLast}
              handleAddToCart={handleAddToCart}
              handleDeleteFromCart={handleDeleteFromCart}
              shop={shop}
            />
          );
        })}
      </div>
    </div>
  );
}
