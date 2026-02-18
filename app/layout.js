import "./globals.css";
import FloatingCart from "./components/FloatingCart";

export const metadata = {
  title: "Campus Delivery System",
  description: "Campus One Delivery",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body>
        {children}
        <FloatingCart />
      </body>
    </html>
  );
}