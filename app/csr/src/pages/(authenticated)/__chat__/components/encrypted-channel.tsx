import { ChannelProvider } from "ably/react";
import type React from "react";
import { memo, useMemo } from "react";

export interface EncryptedChannelProps {
  children: React.ReactNode;
  channelName: string;
  encryptionKey: string;
}

export const EncryptedChannel: React.FC<EncryptedChannelProps> = memo(({ children, channelName, encryptionKey }) => {
  const channelOptions = useMemo(
    () => ({
      cipher: {
        key: new TextEncoder().encode(encryptionKey.padEnd(32, "0")), // Ensure the key is 256 bits (32 bytes)
        algorithm: "aes",
        keyLength: 256,
        mode: "cbc",
      },
    }),
    [encryptionKey, channelName],
  );

  return (
    <ChannelProvider channelName={channelName} options={channelOptions}>
      {children}
    </ChannelProvider>
  );
});
