import * as Dialog from "@radix-ui/react-dialog";

export const DiscardChangesDialog = ({
  isOpen,
  onConfirm,
  onCancel,
}: {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) => {
  return (
    <Dialog.Root open={isOpen}>
      <Dialog.Portal>
        <Dialog.Overlay
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
          }}
        />
        <Dialog.Content
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            maxWidth: "400px",
            padding: "20px",
            borderRadius: "8px",
            backgroundColor: "white",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <div
              style={{
                color: "#46484D",
                textAlign: "center",
                fontFamily: "Inter",
                fontSize: "17px",
                fontStyle: "normal",
                fontWeight: 600,
                lineHeight: "130%",
                letterSpacing: "0.5px",
              }}
            >
              Discard Changes
            </div>

            <div
              style={{
                color: "#46484D",
                textAlign: "center",
                fontSize: "15px",
                fontWeight: 400,
                lineHeight: "150%",
                letterSpacing: "0.5px",
              }}
            >
              Your edits has not been saved. Are you sure you want to leave this page?
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "row",
                gap: "10px",
              }}
            >
              <button
                type="button"
                style={{
                  flex: 1,
                  borderRadius: "32px",
                  padding: "10px 20px",
                  border: "1px solid #FE5D33",
                  color: "#FE5D33",
                  fontWeight: 500,
                  fontSize: "15px",
                  background: "#FFF",
                }}
                onClick={onCancel}
              >
                Cancel
              </button>
              <button
                type="button"
                style={{
                  flex: 1,
                  borderRadius: "32px",
                  padding: "10px 20px",
                  border: "1px solid #FE5D33",
                  color: "#FFFF",
                  fontWeight: 500,
                  fontSize: "15px",
                  background: "#FE5D33",
                }}
                onClick={onConfirm}
              >
                Yes, Exit Page
              </button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
