import clsx from "clsx";
import type { FC } from "react";
import Skeleton from "react-loading-skeleton";

import { ItemCard } from "@/components/activity/desktop/ItemCard";
import type { ActivityProps } from "@/components/activity/interface";
import ShowIf from "@/components/show-if";

import styles from "./styles.module.scss";

export const ContentDesktop: FC<ActivityProps> = (props) => {
  const { tab, handleChangeTab, isLoading, carts, handleLoadMore, hasNextPage, filter, handleChangeFilter } = props;

  return (
    <div className={styles.desktop}>
      <div className={styles.desktop__title}>Activities</div>
      <div className={styles.desktop__container}>
        <div className={styles.desktop__sidebar}>
          <div
            className={clsx(filter === "all" ? styles.desktop__sidebar_item_selected : styles.desktop__sidebar_item)}
            onClick={() => handleChangeFilter("all")}
          >
            All
          </div>
          <div
            className={clsx(filter === "orders" ? styles.desktop__sidebar_item_selected : styles.desktop__sidebar_item)}
            onClick={() => handleChangeFilter("orders")}
          >
            Orders
          </div>
          <div
            className={clsx(filter === "appointment" ? styles.desktop__sidebar_item_selected : styles.desktop__sidebar_item)}
            onClick={() => handleChangeFilter("appointment")}
          >
            Appointment
          </div>
          <div
            className={clsx(filter === "membership" ? styles.desktop__sidebar_item_selected : styles.desktop__sidebar_item)}
            onClick={() => handleChangeFilter("membership")}
          >
            Membership
          </div>
          <div
            className={clsx(filter === "test" ? styles.desktop__sidebar_item_selected : styles.desktop__sidebar_item)}
            onClick={() => handleChangeFilter("test")}
          >
            Test
          </div>
          <div
            className={clsx(filter === "course" ? styles.desktop__sidebar_item_selected : styles.desktop__sidebar_item)}
            onClick={() => handleChangeFilter("course")}
          >
            Courses
          </div>
        </div>
        <div className={styles.desktop__content}>
          <div className={styles.desktop__tabs}>
            <div
              className={clsx(tab === "ongoing" ? styles.desktop__tab_item_selected : styles.desktop__tab_item)}
              onClick={() => handleChangeTab("ongoing")}
            >
              Ongoing
            </div>
            <div
              className={clsx(tab === "history" ? styles.desktop__tab_item_selected : styles.desktop__tab_item)}
              onClick={() => handleChangeTab("history")}
            >
              History
            </div>
          </div>
          <ShowIf condition={isLoading}>
            <div className={styles.desktop__items}>
              {[1, 2].map((item) => (
                <div key={item} className={styles.desktop__activity_card_skeleton}>
                  <div className={styles.desktop__activity_card_skeleton_header}>
                    <div className={styles.desktop__activity_card_skeleton_date}>
                      <Skeleton width={100} height={20} />
                    </div>
                    <div className={styles.desktop__activity_card_skeleton_header_action}>
                      <Skeleton width={80} height={20} />
                      <button type="button" className={styles.desktop__activity_card_skeleton_see_detail_button}>
                        <Skeleton width={24} height={24} />
                      </button>
                    </div>
                  </div>
                  <div className={styles.desktop__activity_card_skeleton_content_container}>
                    <div className={styles.desktop__activity_card_skeleton_estimation_container}>
                      <Skeleton width={150} height={20} />
                    </div>
                    <div className={styles.desktop__activity_card_skeleton_content}>
                      <div className={styles.desktop__activity_card_skeleton_content_image}>
                        <Skeleton width={150} height={150} />
                      </div>
                      <div className={styles.desktop__activity_card_skeleton_content_details}>
                        <Skeleton count={3} height={20} />
                      </div>
                    </div>
                  </div>
                  <div className={styles.desktop__activity_card_skeleton_view_more_container}>
                    <button type="button" className={styles.desktop__activity_card_skeleton_view_more}>
                      <Skeleton width={100} height={20} />
                    </button>
                  </div>
                  <div className={styles.desktop__activity_card_skeleton_divider} />

                  <div className={styles.desktop__activity_card_skeleton_footer}>
                    <div className={styles.desktop__activity_card_skeleton_footer_totals}>
                      <div className={styles.desktop__activity_card_skeleton_footer_total_item}>
                        <Skeleton width={200} height={20} />
                      </div>
                      <div className={styles.desktop__activity_card_skeleton_footer_total_price}>
                        <Skeleton width={100} height={20} />
                      </div>
                    </div>
                    <div className={styles.desktop__activity_card_skeleton_footer_action}>
                      <Skeleton width={200} height={40} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ShowIf>
          <ShowIf condition={!isLoading && carts.length === 0}>
            <div className={styles.desktop__no_items}>
              <div className={styles.desktop__no_items_image}>
                <img src="/assets/il-no-activity.webp" alt="No Activity" />
              </div>
              <div className={styles.desktop__no_items_title}>Looking for Your Activity?</div>
              <div className={styles.desktop__no_items_subtitle}>
                Your activity will show up here once you start making purchases, booking appointments, or subscribing to courses.
              </div>
            </div>
          </ShowIf>
          <ShowIf condition={!isLoading && carts.length !== 0}>
            <div className={styles.desktop__items}>
              {carts.map((item) => (
                <ItemCard key={item.id} {...props} item={item} />
              ))}
            </div>
          </ShowIf>
          <ShowIf condition={hasNextPage}>
            <div className={styles.desktop__load_more_container}>
              <button type="button" className={styles.desktop__load_more} onClick={handleLoadMore}>
                Load more
              </button>
            </div>
          </ShowIf>
        </div>
      </div>
    </div>
  );
};

export default ContentDesktop;
