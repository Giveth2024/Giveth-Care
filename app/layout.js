import "./globals.css";

export const metadata = {
  title: "Cancer Awareness & Support",
  description: "A simple web page to raise awareness, provide support, and inspire hope for cancer fighters and survivors.",
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className=""
      >
        {children}
      </body>
    </html>
  );
}
