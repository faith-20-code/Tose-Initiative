import { TonConnectProvider } from "./TonConnectProvider";

export default function CommunityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <TonConnectProvider>{children}</TonConnectProvider>;
}
