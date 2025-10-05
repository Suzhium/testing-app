import { useAtom } from "jotai";
import { Suspense, lazy, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import { userAtom } from "@/atoms";
import { shopAtom } from "@/atoms/shop";
import { Async } from "@/components/async";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import { Breakpoints, useBreakpoint } from "@/hooks/use-breakpoint";
import type {
  IPaymentPutCurrentCartDiscountRequest,
  IPaymentPutCurrentCartProductRequest,
  IPaymentPutCurrentCartShippingRequest,
  IProduct,
} from "@/models";
import { usePaymentGetProductByIdQuery, usePaymentGetProductRecommendationQuery, usePaymentPutCurrentCartQuery } from "@/query";

const ProductDetailDesktop = lazy(() => import("@/components/shop/desktop/detail/ProductDetailDesktop"));
const ProductDetailMobile = lazy(() => import("@/components/shop/mobile/detail/ProductDetailMobile"));

export function Component() {
  // Hooks
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();
  const { state } = useLocation();

  // State
  const [product, setProduct] = useState<IProduct | null>(null);
  const [shop, setShop] = useAtom(shopAtom);
  const [user] = useAtom(userAtom);
  const { id } = useParams();
  const [recommendations, setRecommendations] = useState<IProduct[]>([]);

  // Queries
  const paymentGetProductRecommendation = usePaymentGetProductRecommendationQuery();
  const paymentPutCurrentCart = usePaymentPutCurrentCartQuery();
  const paymentGetProductById = usePaymentGetProductByIdQuery({ enabled: false, productId: id });

  // Computed State
  const currentQuantity = shop.cart?.products.find((product) => product.product_id === state.product.id)?.quantity;

  // Functions
  const handleAddToCart = async (product: IProduct, priceID: string, quantity: number) => {
    const products: IPaymentPutCurrentCartProductRequest[] = [];
    const discount: IPaymentPutCurrentCartDiscountRequest[] = [];
    const shipping: IPaymentPutCurrentCartShippingRequest[] = [];

    for (const product of shop.cart?.products ?? []) {
      if (product.country !== user.preferences.SELECTED_COUNTRY) continue;

      products.push({
        product_id: product.product_id,
        price_id: product.price_id,
        quantity: product.quantity,
      });
    }

    const productIndex = products.findIndex((p) => p.product_id === product.id);
    if (productIndex > -1 && products[productIndex]) {
      if (quantity === 0) {
        products.splice(productIndex, 1);
      } else {
        products[productIndex].quantity = quantity;
      }
    } else {
      products.push({
        product_id: product.id,
        price_id: priceID,
        quantity: quantity,
      });
    }

    for (const d of shop.cart?.discounts ?? []) {
      discount.push({ code: d.code });
    }

    for (const s of shop.cart?.shipping ?? []) {
      shipping.push({
        name: s.name,
        amount_cents: s.amount_cents,
        currency: s.currency,
        address_line1: s.address_line1,
        address_line2: s.address_line2,
        address_line3: s.address_line3,
        coordinates: s.coordinates,
        country: s.country,
        postal_code: s.postal_code,
        recipient: s.recipient,
        phone_number: s.phone_number,
      });
    }

    const res = await paymentPutCurrentCart.mutateAsync({
      discount,
      products,
      shipping,
    });

    setShop((prev) => ({ ...prev, cart: res.data }));
  };

  const init = async () => {
    if (!state?.product) {
      const product = await paymentGetProductById.refetch();
      if (product.data?.data) {
        setProduct(product.data.data);
      }
    } else {
      setProduct(state.product);
    }

    const res = await paymentGetProductRecommendation.mutateAsync({
      productId: id ?? "",
      country: user?.preferences.SELECTED_COUNTRY,
    });

    setRecommendations(res.data?.products ?? []);
  };

  useEffect(() => {
    // Reset product state when navigating to a new product
    setProduct(null);
    init();
    // Include location.state to detect navigation from recommendations
  }, [id, state]);

  return (
    <Async request={init} skeleton={<Spin />} allowRetry={false}>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <ProductDetailDesktop
            product={product ? { ...product, quantity: currentQuantity || 0 } : null}
            navigate={navigate}
            recommendations={recommendations}
            handleAddToCart={handleAddToCart}
            shop={shop}
          />
        </Suspense>
      </ShowIf>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <ProductDetailMobile
            product={product ? { ...product, quantity: currentQuantity || 0 } : null}
            navigate={navigate}
            recommendations={recommendations}
            handleAddToCart={handleAddToCart}
            shop={shop}
          />
        </Suspense>
      </ShowIf>
    </Async>
  );
}
