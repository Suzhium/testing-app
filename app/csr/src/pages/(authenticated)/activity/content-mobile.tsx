import clsx from "clsx";
import { ArrowLeft } from "lucide-react";
import type { FC } from "react";
import Skeleton from "react-loading-skeleton";

import type { ActivityProps } from "@/components/activity/interface";
import { ItemCard } from "@/components/activity/mobile/ItemCard";
import ShowIf from "@/components/show-if";
import { env } from "@env";

import styles from "./styles.module.scss";

export const ContentMobile: FC<ActivityProps> = (props) => {
  const { isLoading, tab, handleChangeTab, carts, hasNextPage, handleLoadMore, filter, handleChangeFilter } = props;

  return (
    <div className={styles.mobile}>
      <div className={styles.mobile__title}>
        <ArrowLeft onClick={() => window.location.assign(`${env.VITE_SSR_URL}/accounts`)} className={styles.shop__back} />
        Activity
      </div>
      <div className={styles.mobile__container}>
        <div className={styles.mobile__content}>
          <div className={styles.mobile__tabs}>
            <div
              className={clsx(tab === "ongoing" ? styles.mobile__tab_item_selected : styles.mobile__tab_item)}
              onClick={() => handleChangeTab("ongoing")}
            >
              Ongoing
            </div>
            <div
              className={clsx(tab === "history" ? styles.mobile__tab_item_selected : styles.mobile__tab_item)}
              onClick={() => handleChangeTab("history")}
            >
              History
            </div>
          </div>
          <div className={styles.mobile__sidebar}>
            <div className={styles.space_mx_1} />
            <div
              className={clsx(filter === "all" ? styles.mobile__sidebar_item_selected : styles.mobile__sidebar_item)}
              onClick={() => handleChangeFilter("all")}
            >
              All
            </div>
            <div
              className={clsx(filter === "orders" ? styles.mobile__sidebar_item_selected : styles.mobile__sidebar_item)}
              onClick={() => handleChangeFilter("orders")}
            >
              Orders
            </div>
            <div
              className={clsx(filter === "appointment" ? styles.mobile__sidebar_item_selected : styles.mobile__sidebar_item)}
              onClick={() => handleChangeFilter("appointment")}
            >
              Appointment
            </div>
            <div
              className={clsx(filter === "membership" ? styles.mobile__sidebar_item_selected : styles.mobile__sidebar_item)}
              onClick={() => handleChangeFilter("membership")}
            >
              Membership
            </div>
            <div
              className={clsx(filter === "test" ? styles.mobile__sidebar_item_selected : styles.mobile__sidebar_item)}
              onClick={() => handleChangeFilter("test")}
            >
              Tests
            </div>
            <div
              className={clsx(filter === "course" ? styles.mobile__sidebar_item_selected : styles.mobile__sidebar_item)}
              onClick={() => handleChangeFilter("course")}
            >
              Courses
            </div>
            <div className={styles.space_mx_1} />
          </div>
          <ShowIf condition={isLoading}>
            <div className={styles.mobile__items}>
              {[1, 2].map((item) => (
                <div key={item} className={styles.mobile__activity_card_skeleton}>
                  <div className={styles.mobile__activity_card_skeleton_header}>
                    <div className={styles.mobile__activity_card_skeleton_date}>
                      <Skeleton width={100} height={20} />
                    </div>
                    <div className={styles.mobile__activity_card_skeleton_header_action}>
                      <Skeleton width={80} height={20} />
                      <button type="button" className={styles.mobile__activity_card_skeleton_see_detail_button}>
                        <Skeleton width={24} height={24} />
                      </button>
                    </div>
                  </div>
                  <div className={styles.mobile__activity_card_skeleton_content_container}>
                    <div className={styles.mobile__activity_card_skeleton_estimation_container}>
                      <Skeleton width={150} height={20} />
                    </div>
                    <div className={styles.mobile__activity_card_skeleton_content}>
                      <div className={styles.mobile__activity_card_skeleton_content_image}>
                        <Skeleton width={150} height={150} />
                      </div>
                      <div className={styles.mobile__activity_card_skeleton_content_details}>
                        <Skeleton count={3} height={20} />
                      </div>
                    </div>
                  </div>
                  <div className={styles.mobile__activity_card_skeleton_view_more_container}>
                    <button type="button" className={styles.mobile__activity_card_skeleton_view_more}>
                      <Skeleton width={100} height={20} />
                    </button>
                  </div>
                  <div className={styles.mobile__activity_card_skeleton_divider} />
                  <div className={styles.mobile__activity_card_skeleton_footer}>
                    <Skeleton width={200} height={20} />
                    <Skeleton width={100} height={40} />
                  </div>
                </div>
              ))}
            </div>
          </ShowIf>
          <ShowIf condition={!isLoading && carts.length === 0}>
            <div className={styles.mobile__no_items}>
              <div className={styles.mobile__no_items_image}>
                <img src="/assets/il-no-activity.webp" alt="No Activity" />
              </div>
              <div className={styles.mobile__no_items_title}>Looking for Your Activity?</div>
              <div className={styles.mobile__no_items_subtitle}>
                Your activity will show up here once you start making purchases, booking appointments, or subscribing to courses.
              </div>
            </div>
          </ShowIf>

          <ShowIf condition={!isLoading && carts.length > 0}>
            <div className={styles.mobile__items}>
              {carts.map((item) => (
                <ItemCard key={item.id} item={item} {...props} />
              ))}
            </div>
          </ShowIf>
          <ShowIf condition={hasNextPage}>
            <div className={styles.mobile__load_more_container}>
              <button type="button" className={styles.mobile__load_more} onClick={handleLoadMore}>
                Load more
              </button>
            </div>
          </ShowIf>
        </div>
      </div>
      <div className={styles.space_mt_20} />
    </div>
  );
};

export default ContentMobile;
