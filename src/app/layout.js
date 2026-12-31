import './globals.css'
import { Plus_Jakarta_Sans } from 'next/font/google'
import Script from 'next/script'
import { StructuredData, sitewideSchema } from '@/components/ui/StructuredData'
import CallButton from '@/components/ui/CallButton'
import FlotingIcons from '@/components/ui/FlotingIcons'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jakarta',
})

export const metadata = {
  title: 'Digital Marketing Services in Dehradun | RankMantra',
  description: 'RankMantra is the best digital marketing agency in Dehradun – provides professional digital marketing services to strengthen your business entity in the form of SEO, PPC, SMM and web development.',
  alternates: {
    canonical: 'https://rankmantra.com/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon.png', sizes: '120x120', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jakarta.variable}>
      {/* clean-type: the About page typography, on every page (see globals.css) */}
      <body className="clean-type">
        <StructuredData id="sitewide-structured-data" schema={sitewideSchema} />
        {children}
        <FlotingIcons />
        <CallButton />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-YRL5W2H3KK"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-YRL5W2H3KK');
          `}
        </Script>
        <Script id="ai-chat-widget" strategy="lazyOnload">
          {`
            (function () {
              var base = "https://vdk-viber-runtime-prod.bot.botpress.host";
              var botId = "d90cb5b1-9056-4a4e-aa92-797269bbf010";
              var css = document.createElement("link");
              css.rel = "stylesheet";
              css.href = base + "/edge/webchat.css";
              document.head.appendChild(css);
              var js = document.createElement("script");
              js.src = base + "/edge/webchat.js";
              js.async = true;
              js.onload = function () {
                function mountChat(data) {
                  if (!window.VdkEdgeWebchat) return false;
                  window.__VDK_EDGE_CONFIG = data;
                  window.VdkEdgeWebchat.mount(Object.assign({}, data.webchat, {
                    mode: "bubble",
                    color: "#dc2626",
                    baseUrl: base,
                    botId: botId
                  }));
                  return true;
                }

                fetch(base + "/edge/bots/" + botId + "/config")
                  .then(function (res) {
                    if (!res.ok) throw new Error("Chatbot config returned " + res.status);
                    return res.json();
                  })
                  .then(function (data) {
                    if (mountChat(data)) {
                      window.setTimeout(function () {
                        if (!document.querySelector(".vdk-edge-launcher")) mountChat(data);
                      }, 1500);
                    }
                  })
                  .catch(function (err) { console.error("AI chat failed to load", err); });
              };
              document.body.appendChild(js);
            })();
          `}
        </Script>
      </body>
    </html>
  )
}
