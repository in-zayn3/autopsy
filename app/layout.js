export const metadata = {
  title: "Autopsy — AI PR Reviewer",
  description: "Find what's killing your codebase. AI-powered pull request review.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
