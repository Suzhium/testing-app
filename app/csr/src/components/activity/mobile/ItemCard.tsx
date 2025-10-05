import { startCase } from "lodash-es";
import { CalendarFoldIcon, ChevronDownIcon, ChevronRightIcon, ChevronUpIcon, Clock4Icon, MessageSquareTextIcon } from "lucide-react";
import moment from "moment";
import { type FC, useState } from "react";
import { CSSTransition } from "react-transition-group";

import type { ActivityProps } from "@/components/activity/interface";
import { Button } from "@/components/common/button";
import ShippingIcon from "@/components/icons/shipping";
import ShowIf from "@/components/show-if";
import { convertISOCurrencyToSymbol, formatMoney } from "@/lib/currency";
import type { ICart, ICartCourseSubscription } from "@/models";

import styles from "../styles.module.scss";

const ProductCard: FC<{ item: ICart } & ActivityProps> = (props) => {
  const { item, handleSeeDetails, navigate, shop } = props;

  const [isExpanded, setIsExpanded] = useState(false);

  // Computed state
  const firstProduct = item.products.length > 0 ? item.products[0] : null;
  const otherProducts = item.products.length > 1 ? item.products.slice(1) : [];
  const totalItems = item.products?.reduce((acc, cur) => acc + cur.quantity, 0) || 0;

  const currency = item.currency || "sgd";

  let shopPolicy = shop.shopPolicy;
  if (shop.shopPolicies && currency in shop.shopPolicies) {
    shopPolicy = shop.shopPolicies[currency] || shop.shopPolicy;
  }

  return (
    <div className={styles.mobile__activity_card}>
      <div className={styles.mobile__activity_card_header}>
        <div className={styles.mobile__activity_card_date}>{item.checked_out_at ? moment(item.checked_out_at).format("D MMM yyyy") : ""}</div>
        <div className={styles.mobile__activity_card_header_action}>
          <div className={styles.mobile__activity_card_status}>{startCase(item.status)}</div>
          <ShowIf condition={item.status !== "draft"}>
            <button type="button" className={styles.mobile__activity_card_see_detail_button} onClick={() => handleSeeDetails(item)}>
              <ChevronRightIcon className={styles.mobile__activity_card_arrow} />
            </button>
          </ShowIf>
        </div>
      </div>
      <div className={styles.mobile__activity_card_content_container}>
        <ShowIf condition={item.status === "confirmed" && !!item.delivery_estimation && !!item.latest_delivery_estimation}>
          <div className={styles.mobile__activity_card_estimation_container}>
            <ShippingIcon className={styles.mobile__activity_card_estimation_icon} />
            <div className={styles.mobile__activity_card_estimation_text}>
              Receive between {moment(item.delivery_estimation).format("D MMM yyyy")} to{" "}
              {moment(item.latest_delivery_estimation).format("D MMM yyyy")}
            </div>
          </div>
        </ShowIf>
        <ShowIf condition={item.status === "shipped" && !!item.receive_by}>
          <div className={styles.mobile__activity_card_estimation_container}>
            <ShippingIcon className={styles.mobile__activity_card_estimation_icon} />
            <div className={styles.mobile__activity_card_estimation_text}>Receive by {moment(item.receive_by).format("D MMM yyyy")}</div>
          </div>
        </ShowIf>
        <ShowIf condition={item.status === "completed" && (!!item.receive_by || !!item.delivered_at)}>
          <div className={styles.mobile__activity_card_estimation_container}>
            <ShippingIcon className={styles.mobile__activity_card_estimation_icon} />
            <div className={styles.mobile__activity_card_estimation_text}>
              {item.delivered_at ? "Delivered at" : "Receive by"} {moment(item.delivered_at || item.receive_by).format("D MMM yyyy")}
            </div>
          </div>
        </ShowIf>
        <ShowIf condition={!!firstProduct}>
          <div className={styles.mobile__activity_card_content}>
            <div className={styles.mobile__activity_card_content_image}>
              <img src={firstProduct?.image_url} alt="activity" />
            </div>
            <div className={styles.mobile__activity_card_content_details}>
              <div className={styles.mobile__activity_card_content_details_name}>{firstProduct?.name}</div>
              <div className={styles.mobile__activity_card_content_details_info}>
                <div className={styles.mobile__activity_card_content_details_variant}> </div>
                <div className={styles.mobile__activity_card_content_details_quantity}>x{firstProduct?.quantity}</div>
              </div>
              <div className={styles.mobile__activity_card_content_details_pricing}>
                <ShowIf condition={(firstProduct?.discount ?? 0) > 0}>
                  <div className={styles.mobile__activity_card_content_details_original_price}>
                    {convertISOCurrencyToSymbol(currency)}
                    {formatMoney((firstProduct?.original_price || 0) / 100, shopPolicy)}
                  </div>
                </ShowIf>
                <div className={styles.mobile__activity_card_content_details_final_price}>
                  {convertISOCurrencyToSymbol(currency)}
                  {formatMoney((firstProduct?.final_price || 0) / 100, shopPolicy)}
                </div>
              </div>
            </div>
          </div>
        </ShowIf>
        <CSSTransition
          in={isExpanded}
          timeout={300}
          classNames={{
            enter: styles.expandEnter,
            enterActive: styles.expandEnterActive,
            exit: styles.expandExit,
            exitActive: styles.expandExitActive,
          }}
          unmountOnExit
        >
          <div>
            {otherProducts.map((product) => (
              <div key={product.id} className={styles.mobile__activity_card_content}>
                <div className={styles.mobile__activity_card_content_image}>
                  <img src={product?.image_url} alt="activity" />
                </div>
                <div className={styles.mobile__activity_card_content_details}>
                  <div className={styles.mobile__activity_card_content_details_name}>{product?.name}</div>
                  <div className={styles.mobile__activity_card_content_details_info}>
                    <div className={styles.mobile__activity_card_content_details_variant}> </div>
                    <div className={styles.mobile__activity_card_content_details_quantity}>x{product?.quantity}</div>
                  </div>
                  <div className={styles.mobile__activity_card_content_details_pricing}>
                    <ShowIf condition={(product?.discount ?? 0) > 0}>
                      <div className={styles.mobile__activity_card_content_details_original_price}>
                        {convertISOCurrencyToSymbol(currency)}
                        {formatMoney((product?.original_price || 0) / 100, shopPolicy)}
                      </div>
                    </ShowIf>
                    <div className={styles.mobile__activity_card_content_details_final_price}>
                      {convertISOCurrencyToSymbol(currency)}
                      {formatMoney((product?.final_price || 0) / 100, shopPolicy)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CSSTransition>
      </div>
      <ShowIf condition={otherProducts.length > 0}>
        <div className={styles.mobile__activity_card_view_more_container}>
          <button type="button" className={styles.mobile__activity_card_view_more} onClick={() => setIsExpanded(!isExpanded)}>
            <ShowIf condition={!isExpanded}>
              <div className={styles.mobile__activity_card_view_more_text}>View more</div>
              <ChevronDownIcon className={styles.mobile__activity_card_view_more_icon} />
            </ShowIf>
            <ShowIf condition={isExpanded}>
              <div className={styles.mobile__activity_card_view_more_text}>View less</div>
              <ChevronUpIcon className={styles.mobile__activity_card_view_more_icon} />
            </ShowIf>
          </button>
        </div>
      </ShowIf>
      <ShowIf condition={otherProducts.length === 0}>
        <div className={styles.space_my_4} />
      </ShowIf>
      <div className={styles.mobile__activity_card_divider} />
      <div className={styles.mobile__activity_card_footer}>
        <div className={styles.mobile__activity_card_footer_totals}>
          <div className={styles.mobile__activity_card_footer_total_item}>Total Items ({totalItems})</div>
          <div className={styles.mobile__activity_card_footer_total_price}>
            {convertISOCurrencyToSymbol(currency)}
            {formatMoney(item.amount_cents / 100, shopPolicy)}
          </div>
        </div>
        <ShowIf condition={item.status === "draft"}>
          <div className={styles.mobile__activity_card_footer_action}>
            <Button className={styles.mobile__activity_card_footer_buy_again} onClick={() => navigate("/cart")}>
              See Cart
            </Button>
          </div>
        </ShowIf>
      </div>
    </div>
  );
};

const TestCard: FC<{ item: ICart } & ActivityProps> = (props) => {
  const { item, handleSeeDetails, shop } = props;

  // Computed state
  const totalItems = item.products?.reduce((acc, cur) => acc + cur.quantity, 0) || 0;

  const currency = item.currency || "sgd";

  let shopPolicy = shop.shopPolicy;
  if (shop.shopPolicies && currency in shop.shopPolicies) {
    shopPolicy = shop.shopPolicies[currency] || shop.shopPolicy;
  }

  return (
    <div className={styles.mobile__activity_card}>
      <div className={styles.mobile__activity_card_header}>
        <div className={styles.mobile__activity_card_date}>{item.checked_out_at ? moment(item.checked_out_at).format("D MMM yyyy") : ""}</div>
        <div className={styles.mobile__activity_card_header_action}>
          <div className={styles.mobile__activity_card_status}>{startCase(item.status)}</div>
          <ShowIf condition={item.status !== "draft"}>
            <button type="button" className={styles.mobile__activity_card_see_detail_button} onClick={() => handleSeeDetails(item)}>
              <ChevronRightIcon className={styles.mobile__activity_card_arrow} />
            </button>
          </ShowIf>
        </div>
      </div>
      <div className={styles.mobile__activity_card_content_container}>
        <div className={styles.mobile__activity_card_content}>
          <div className={styles.mobile__activity_card_content_test_image}>
            {/* biome-ignore lint: */}
            <ShowIf condition={(item.custom_detail as any)?.test_id && (item.custom_detail as any)?.test_id === "fertility-couple"}>
              <img src="/assets/il-test-couple-fertility.webp" alt="activity" />
            </ShowIf>
            {/* biome-ignore lint: */}
            <ShowIf condition={(item.custom_detail as any)?.test_id && (item.custom_detail as any)?.test_id === "fertility-comprehensive"}>
              <img src="/assets/il-test-comprehensive-fertility.webp" alt="activity" />
            </ShowIf>
            {/* biome-ignore lint: */}
            <ShowIf condition={(item.custom_detail as any)?.test_id && (item.custom_detail as any)?.test_id === "fertility-basic"}>
              <img src="/assets/il-test-basic-fertility.webp" alt="activity" />
            </ShowIf>
            {/* biome-ignore lint: */}
            <ShowIf condition={(item.custom_detail as any)?.test_id && (item.custom_detail as any)?.test_id === "meonopause-basic"}>
              <img src="/assets/il-test-basic-meonopause.webp" alt="activity" />
            </ShowIf>
            {/* biome-ignore lint: */}
            <ShowIf condition={(item.custom_detail as any)?.test_id && (item.custom_detail as any)?.test_id === "menopause-comprehensive"}>
              <img src="/assets/il-test-comprehensive-menopause.webp" alt="activity" />
            </ShowIf>
            <ShowIf
              condition={
                // biome-ignore lint:
                (!item.custom_detail as any)?.test_id ||
                !["fertility-couple", "fertility-comprehensive", "fertility-basic", "menopause-basic", "menopause-comprehensive"].includes(
                  // biome-ignore lint:
                  (item.custom_detail as any)?.test_id,
                )
              }
            >
              <img src="/Zora-Health-Sq-Orange-150x150.png" alt="activity" />
            </ShowIf>
          </div>
          <div>
            <div className={styles.mobile__activity_card_test_title}>
              {/* biome-ignore lint: */}
              {(item.custom_detail as any)?.test ?? "Test Order"}
            </div>{" "}
            <div className={styles.mobile__activity_card_test_validity}>
              <CalendarFoldIcon size={16} />
              Valid till{" "}
              {moment(item.paid_at || item.checked_out_at)
                .add(90, "days")
                .format("D MMM yyyy")}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.mobile__activity_card_divider} />
      <div className={styles.mobile__activity_card_footer}>
        <div className={styles.mobile__activity_card_footer_totals}>
          <div className={styles.mobile__activity_card_footer_total_item}>Total Items ({totalItems})</div>
          <div className={styles.mobile__activity_card_footer_total_price}>
            {convertISOCurrencyToSymbol(currency)}
            {formatMoney(item.amount_cents / 100, shopPolicy)}
          </div>
        </div>
      </div>
    </div>
  );
};

const MembershipCard: FC<{ item: ICart } & ActivityProps> = (props) => {
  const { item, navigate, shop } = props;

  // Computed state
  const firstProduct = item.products.length > 0 ? item.products[0] : null;

  if (firstProduct) {
    firstProduct.name = "Membership Subscription";
    firstProduct.vendor = "Membership";
    firstProduct.image_url = "/Zora-Health-Sq-Orange-150x150.png";
    if (firstProduct?.note === "all") {
      firstProduct.vendor = "All access";
    } else if (firstProduct?.note === "single") {
      firstProduct.vendor = "Single access";
    }
  }

  const currency = item.currency || "sgd";

  let shopPolicy = shop.shopPolicy;
  if (shop.shopPolicies && currency in shop.shopPolicies) {
    shopPolicy = shop.shopPolicies[currency] || shop.shopPolicy;
  }

  return (
    <div className={styles.mobile__activity_card}>
      <div className={styles.mobile__activity_card_header}>
        <div className={styles.mobile__activity_card_date}>{item.checked_out_at ? moment(item.checked_out_at).format("D MMM yyyy") : ""}</div>
        <div className={styles.mobile__activity_card_header_action}>
          <div className={styles.mobile__activity_card_status}>{startCase(item.status)}</div>
        </div>
      </div>
      <div className={styles.mobile__activity_card_content_container}>
        <ShowIf condition={!!firstProduct}>
          <div className={styles.mobile__activity_card_content}>
            <div className={styles.mobile__activity_card_content_image}>
              <img src={firstProduct?.image_url} alt="activity" />
            </div>
            <div className={styles.mobile__activity_card_content_details}>
              <div className={styles.mobile__activity_card_content_details_name}>{firstProduct?.name}</div>
              <div className={styles.mobile__activity_card_content_details_info}>
                <div className={styles.mobile__activity_card_content_details_variant}> </div>
                <div className={styles.mobile__activity_card_content_details_quantity}>x{firstProduct?.quantity}</div>
              </div>
              <div className={styles.mobile__activity_card_content_details_pricing}>
                <ShowIf condition={(firstProduct?.discount ?? 0) > 0}>
                  <div className={styles.mobile__activity_card_content_details_original_price}>
                    {convertISOCurrencyToSymbol(currency)}
                    {formatMoney((firstProduct?.original_price || 0) / 100, shopPolicy)}
                  </div>
                </ShowIf>
                <div className={styles.mobile__activity_card_content_details_final_price}>
                  {convertISOCurrencyToSymbol(currency)}
                  {formatMoney((firstProduct?.final_price || 0) / 100, shopPolicy)}
                </div>
              </div>
            </div>
          </div>
        </ShowIf>
      </div>

      <div className={styles.space_my_4} />

      <div className={styles.mobile__activity_card_divider} />
      <div className={styles.mobile__activity_card_footer}>
        <div className={styles.mobile__activity_card_footer_totals}>
          <div className={styles.mobile__activity_card_footer_total_item}>Total</div>
          <div className={styles.mobile__activity_card_footer_total_price}>
            {convertISOCurrencyToSymbol(currency)}
            {formatMoney(item.amount_cents / 100, shopPolicy)}
          </div>
        </div>
        <ShowIf condition={item.kind === "product" && item.status === "draft"}>
          <div className={styles.mobile__activity_card_footer_action}>
            <Button className={styles.mobile__activity_card_footer_buy_again} onClick={() => navigate("/cart")}>
              See Cart
            </Button>
          </div>
        </ShowIf>
      </div>
    </div>
  );
};

const AppointmentCard: FC<{ item: ICart } & ActivityProps> = (props) => {
  const { item, handleSeeDetails, shop } = props;

  const currency = item.currency || "sgd";

  let shopPolicy = shop.shopPolicy;
  if (shop.shopPolicies && currency in shop.shopPolicies) {
    shopPolicy = shop.shopPolicies[currency] || shop.shopPolicy;
  }

  return (
    <div className={styles.mobile__activity_card}>
      <div className={styles.mobile__activity_card_header}>
        <div className={styles.mobile__activity_card_date}>
          {item.custom_detail?.start_date_time ? moment(item.custom_detail?.start_date_time).format("D MMM yyyy") : ""}
        </div>
        <div className={styles.mobile__activity_card_header_action}>
          <ShowIf condition={item.status !== "draft"}>
            <button type="button" className={styles.mobile__activity_card_see_detail_button} onClick={() => handleSeeDetails(item)}>
              <ChevronRightIcon className={styles.mobile__activity_card_arrow} />
            </button>
          </ShowIf>
        </div>
      </div>
      <div className={styles.mobile__activity_card_content_container}>
        <div className={styles.mobile__activity_card_content}>
          <div className={styles.mobile__activity_card_content_image_circle}>
            <img src="/assets/Zora-Health-Sq-Peach-320x320.png" alt="activity" />
          </div>
          <div className={styles.mobile__activity_card_content_details}>
            <div className={styles.mobile__activity_card_content_details_name}>Video Call with Anna Haotanto</div>
            <div className={styles.mobile__activity_card_content_details_info}>
              <div>
                <div className={styles.mobile__activity_card_content_details_info_row}>
                  <Clock4Icon className={styles.mobile__activity_card_content_details_variant_icon} />
                  <div className={styles.mobile__activity_card_content_details_variant}>
                    {" "}
                    {moment(item.custom_detail?.start_date_time).format("h:mm")} - {moment(item.custom_detail?.end_date_time).format("h:mma")}
                  </div>
                </div>
                <div className={styles.mobile__activity_card_content_details_info_row}>
                  <MessageSquareTextIcon className={styles.mobile__activity_card_content_details_variant_icon} />
                  <div className={styles.mobile__activity_card_content_details_variant}>{item.custom_detail?.focus_area}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.space_my_4} />
      <div className={styles.mobile__activity_card_divider} />
      <div className={styles.mobile__activity_card_footer}>
        <div className={styles.mobile__activity_card_footer_totals}>
          <div className={styles.mobile__activity_card_footer_total_item}>Total</div>
          <div className={styles.mobile__activity_card_footer_total_price}>
            {convertISOCurrencyToSymbol(currency)}
            {formatMoney(item.amount_cents / 100, shopPolicy)}
          </div>
        </div>
      </div>
      <div className={styles.mobile__activity_card_footer}>
        <div className={styles.mobile__activity_card_footer_totals}>
          <div />
          <Button
            onClick={() => window.open(item.custom_detail?.video_url, "_blank")}
            className={styles.mobile__activity_card_content_details_button}
          >
            Join Google Meet
          </Button>
        </div>
      </div>
    </div>
  );
};

const CourseCard: FC<{ item: ICart } & ActivityProps> = (props) => {
  const { item, handleSeeDetails, shop } = props;

  const currency = item.currency || "sgd";

  let shopPolicy = shop.shopPolicy;
  if (shop.shopPolicies && currency in shop.shopPolicies) {
    shopPolicy = shop.shopPolicies[currency] || shop.shopPolicy;
  }

  const detail =
    item.custom_detail && typeof item.custom_detail === "object" && "subscription_is_membership" in item.custom_detail
      ? (item.custom_detail as unknown as ICartCourseSubscription)
      : undefined;

  if (!detail) return null;

  return (
    <div className={styles.mobile__activity_card}>
      <div className={styles.mobile__activity_card_header}>
        <div className={styles.mobile__activity_card_date}>{item.checked_out_at ? moment(item.checked_out_at).format("D MMM yyyy") : ""}</div>
        <div className={styles.mobile__activity_card_header_action}>
          {/* <div className={styles.mobile__activity_card_status}>{startCase(item.status)}</div> */}
          <ShowIf condition={item.status !== "draft"}>
            <button type="button" className={styles.mobile__activity_card_see_detail_button} onClick={() => handleSeeDetails(item)}>
              <ChevronRightIcon className={styles.mobile__activity_card_arrow} />
            </button>
          </ShowIf>
        </div>
      </div>
      <div className={styles.mobile__activity_card_content_container}>
        <div className={styles.mobile__activity_card_content}>
          <div className={styles.mobile__activity_card_content_test_image}>
            <img src={detail.images?.header_image ? detail.images.header_image : "/Zora-Health-Sq-Orange-150x150.png"} alt="activity" />
          </div>
          <div>
            <div className={styles.mobile__activity_card_test_title}>{detail.name} (12-Month Subscription)</div>{" "}
            <div className={styles.mobile__activity_card_test_validity}>
              <CalendarFoldIcon size={16} />
              Renews on {moment(detail.subscription_end_date).format("D MMM yyyy")}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.mobile__activity_card_divider} />
      <div className={styles.mobile__activity_card_footer}>
        <div className={styles.mobile__activity_card_footer_totals}>
          <div className={styles.mobile__activity_card_footer_total_item}>Total</div>
          <div className={styles.mobile__activity_card_footer_total_price}>
            {convertISOCurrencyToSymbol(currency)}
            {formatMoney(item.amount_cents / 100, shopPolicy)}
          </div>
        </div>
      </div>
    </div>
  );
};

export const ItemCard: FC<{ item: ICart } & ActivityProps> = (props) => {
  const { item } = props;

  return (
    <>
      <ShowIf condition={item.kind === "product"}>
        <ProductCard {...props} />
      </ShowIf>
      <ShowIf condition={item.kind === "membership"}>
        <MembershipCard {...props} />
      </ShowIf>
      <ShowIf condition={item.kind === "appointment"}>
        <AppointmentCard {...props} />
      </ShowIf>
      <ShowIf condition={item.kind === "test"}>
        <TestCard {...props} />
      </ShowIf>
      <ShowIf condition={item.kind === "course"}>
        <CourseCard {...props} />
      </ShowIf>
    </>
  );
};
