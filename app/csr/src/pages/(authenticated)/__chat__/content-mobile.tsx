import { ArrowLeftIcon, LucideCheckCheck, SearchIcon, XIcon } from "lucide-react";
import moment from "moment";
import { type FC, createRef, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TextareaAutosize from "react-textarea-autosize";

import { Button } from "@/components/common/button";
import { ScrollArea } from "@/components/common/scroll-area";
import ShowIf from "@/components/show-if";

import { SendIcon } from "./components/send-icon";
import type { ContentProps } from "./interface";
import styles from "./styles.module.scss";

export const ContentMobile: FC<ContentProps> = (props) => {
  const {
    handleSendMessage,
    groupedMessages,
    user,
    messageInput,
    setMessageInput,
    searchMode,
    setSearchMode,
    searchTerm,
    handleSearch,
    searchResult,
    handleAddMessageRef,
    scrollToMessage,
    hasMoreMessages,
    handleLoadMoreMessages,
  } = props;

  const bottomRef = createRef<HTMLDivElement>();
  const [isInitialized, setIsInitialized] = useState(false);

  const navigate = useNavigate();

  const handleScrollBottom = () => {
    bottomRef.current?.scrollIntoView();
  };

  // Only scroll to bottom on first load
  useEffect(() => {
    if (!isInitialized && bottomRef.current && groupedMessages.length > 0) {
      handleScrollBottom();
      setIsInitialized(true);
    }
  }, [bottomRef, isInitialized, groupedMessages]);

  return (
    <div className={styles.mobile__chat_container}>
      <div className={styles.mobile__chat_column}>
        <ShowIf condition={searchMode}>
          <div className={styles.mobile__chat_search}>
            <div className={styles.mobile__chat_search_header}>
              <div className={styles.mobile__chat_search_input_container}>
                <SearchIcon className={styles.mobile__chat_search_input_icon} />
                <input
                  className={styles.mobile__chat_search_input}
                  type="text"
                  value={searchTerm}
                  placeholder="Search..."
                  onChange={(e) => handleSearch(e.target.value)}
                />
                <ShowIf condition={searchTerm.length > 0}>
                  <button type="button" className={styles.mobile__chat_search_input_clear} onClick={() => handleSearch("")}>
                    <XIcon className={styles.mobile__chat_search_input_clear_icon} />
                  </button>
                </ShowIf>
              </div>

              <button type="button" className={styles.mobile__chat_search_close} onClick={() => setSearchMode(false)}>
                Cancel
              </button>
            </div>

            <div className={styles.mobile__chat_search_results}>
              <ShowIf condition={searchTerm.length > 0 && searchResult.length === 0}>
                <div className={styles.mobile__chat_search_results_no_result}>No result found for "{searchTerm}"</div>
              </ShowIf>
              <ShowIf condition={searchResult.length > 0}>
                <div className={styles.mobile__chat_search_results_count}>{searchResult.length} Messages found</div>
              </ShowIf>

              <div className={styles.mobile__chat_search_results_messages}>
                {searchResult.map((result) => {
                  const timestamp = moment(result.timestamp);
                  let timestampString = "";

                  if (timestamp.isAfter(moment().subtract(1, "days"))) {
                    // If within the last 24 hours, show the time
                    timestampString = timestamp.format("HH:mm");
                  } else if (timestamp.isAfter(moment().subtract(7, "days"))) {
                    // Else if within the last 7 days, show the day
                    timestampString = timestamp.format("dddd");
                  } else {
                    // Else show the date
                    timestampString = timestamp.format("DD MMM YYYY");
                  }

                  return (
                    <div
                      key={result.id}
                      className={styles.mobile__chat_search_results_messages_item}
                      onClick={() => {
                        scrollToMessage(result.id);
                        setSearchMode(false);
                      }}
                      role="button"
                      tabIndex={0}
                    >
                      <div className={styles.mobile__chat_search_results_messages_item_header}>
                        <div className={styles.mobile__chat_search_results_messages_item_header_name}>{result.username}</div>
                        <div className={styles.mobile__chat_search_results_messages_item_header_time}>
                          <LucideCheckCheck className={styles.mobile__chat_search_results_messages_icon} />
                          <span className={styles.mobile__chat_search_results_messages_time}>{timestampString}</span>
                        </div>
                      </div>
                      <div className={styles.mobile__chat_search_results_messages_item_text}>
                        {result.text.length > 45 ? `${result.text.substring(0, 45)}...` : result.text}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </ShowIf>

        <div className={styles.mobile__chat_left}>
          <div className={styles.mobile__chat_header}>
            <button type="button" className={styles.mobile__back_button} onClick={() => navigate(-1)}>
              <ArrowLeftIcon className={styles.mobile__back_button_icon} />
            </button>
            <img className={styles.mobile__chat_profile_picture} src="/assets/care-advocate.png" alt="anna" />
            <div className={styles.mobile__chat_name_status}>
              <div className={styles.mobile__chat_name}>
                <div>Anna Haotanto</div>
                {/* <button type="button" className={styles.mobile__room_detail_button}>
                  <ChevronRightIcon className={styles.mobile__room_detail_button_icon} />
                </button> */}
              </div>
              <div className={styles.mobile__chat_status}>
                <div className={styles.mobile__chat_status_circle} />
                Online
              </div>
            </div>
            <button type="button" className={styles.mobile__chat_search_action} onClick={() => setSearchMode(true)}>
              <SearchIcon className={styles.mobile__chat_search_action_icon} />
            </button>
          </div>
          <div className={styles.mobile__chat_content}>
            <ScrollArea id="chat-messages" className={styles.mobile__chat_messages}>
              <div className={styles.space_mt_2} />{" "}
              <ShowIf condition={hasMoreMessages}>
                <button type="button" className={styles.mobile__message_load_more} onClick={handleLoadMoreMessages}>
                  Load more messages
                </button>
              </ShowIf>
              {groupedMessages.map((group) => {
                return (
                  <div key={group.index} className={styles.mobile__message_container}>
                    <div className={styles.mobile__message_time_period}>{group.label}</div>
                    {group.messages.map((message) => {
                      return (
                        <div
                          key={message.id}
                          className={message.userId === user.id ? styles.mobile__message : styles.mobile__message_left}
                          ref={(el) => {
                            if (el) handleAddMessageRef(message.id, el);
                          }}
                        >
                          <p className={styles.mobile__message_content}>{message.text}</p>
                          <div id="message-time" className={styles.mobile__message_time}>
                            {moment(message.timestamp).format("HH:mm")}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
              <div ref={bottomRef} />
              <div className={styles.space_mt_4} />
            </ScrollArea>
            {/* <div className={styles.mobile__scroll_down_button_container}>
                <div />
                <Button id="send-message-button" size="icon" className={styles.mobile__scroll_down_button} onClick={handleScrollBottom}>
                  <ArrowDownToLineIcon />
                </Button>
                <div />
              </div> */}
          </div>
          <div className={styles.mobile__chat_action}>
            <div id="message-input-container" className={styles.mobile__message_input_container}>
              <form
                id="message-input-controls"
                className={styles.mobile__message_input_controls}
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(messageInput);
                  setMessageInput("");
                }}
              >
                <TextareaAutosize
                  id="message-input"
                  placeholder="Message..."
                  name="message-input"
                  className={styles.mobile__message_input}
                  maxRows={10}
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      if (messageInput.trim()) {
                        handleSendMessage(messageInput);
                        setMessageInput("");
                      }
                    }
                  }}
                />
                <Button id="send-message-button" size="icon" className={styles.mobile__send_message_button}>
                  <SendIcon className={styles.mobile__send_message_button_icon} />
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* <div className={styles.mobile__chat_right}>
          <div className={styles.mobile__profile}>
            <img className={styles.mobile__profile_picture} src="/assets/care-anna-mobile.png" alt="anna" />
            <div className={styles.mobile__profile_name}>Anna Haotanto</div>
          </div>
          <div className={styles.mobile__media}>
            <div className={styles.mobile__media_title}>Media</div>
            <div className={styles.mobile__media_empty}>No media found</div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default ContentMobile;
