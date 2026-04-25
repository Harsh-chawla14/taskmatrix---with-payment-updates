import "./globals.css";

export const metadata = {
  title: "TaskMatrix",
  description: "Task management app with Supabase and Stripe",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">{children}</body>
    </html>
  );
}