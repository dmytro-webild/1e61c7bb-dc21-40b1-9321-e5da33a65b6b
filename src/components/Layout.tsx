import { Outlet } from "react-router-dom";
import NavbarCrossMenu from "@/components/navbars/NavbarCrossMenu";
import FooterNewsletterReveal from "@/components/sections/footer/FooterNewsletterReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="square" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarCrossMenu
          brand="رونق"
          navItems={[
            {
              name: "الرئيسية",
              href: "#hero"
            },
            {
              name: "التشكيلة",
              href: "#gallery"
            },
            {
              name: "دليل المقاسات",
              href: "#faq"
            },
            {
              name: "من نحن",
              href: "#about"
            },
            {
              name: "تواصل معنا",
              href: "#contact-arch-window"
            }
          ]}
          contactLabel="اطلب عبر واتساب"
          contactHref="#contact-arch-window"
          socials={[
            {
              label: "إنستغرام",
              href: "#"
            },
            {
              label: "فيسبوك",
              href: "#"
            },
            {
              label: "واتساب",
              href: "#contact-arch-window"
            }
          ]}
          introDelay={1.2}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/1e61c7bb-dc21-40b1-9321-e5da33a65b6b-1798621074573.svg"
        />
      </header>
      <main className="flex-grow" data-button="square" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer" className="relative z-10 flex min-h-svh flex-col justify-end bg-card pt-[clamp(4rem,9svh,6rem)]">
        <FooterNewsletterReveal
          brand="رونق"
          socials={[
            {
              text: "فيسبوك",
              href: "#"
            },
            {
              text: "إنستغرام",
              href: "#"
            },
            {
              text: "واتساب",
              href: "https://wa.me/218XXXXXXXXX"
            }
          ]}
          message="للطلب أو الاستفسار عن المقاسات والألوان المتوفرة،"
          messageMuted="راسلنا مباشرة عبر واتساب."
          email="hello@example.com"
          newsletterTitle="اشترك في نشرة رونق"
          newsletterDescription="اطلع على أحدث التشكيلات والقطع الجديدة في المتجر."
          submitText="إرسال"
          links={[
            {
              text: "الرئيسية",
              href: "#hero"
            },
            {
              text: "الكتالوج",
              href: "#gallery"
            },
            {
              text: "دليل المقاسات",
              href: "#faq"
            },
            {
              text: "عن رونق",
              href: "#about"
            },
            {
              text: "تواصل معنا",
              href: "#contact-arch-window"
            }
          ]}
          copyright="جميع الحقوق محفوظة © 2026 رونق"
          namePlaceholder="الاسم"
          emailPlaceholder="البريد الإلكتروني"
          successText="شكراً لك، تم تسجيلك في القائمة."
          sendingText="جاري الإرسال..."
          errorText="لم يتم الإرسال، يرجى المحاولة مرة أخرى."
          logoSrc="https://storage.googleapis.com/webild/generated/logos/1e61c7bb-dc21-40b1-9321-e5da33a65b6b-1798621074573.svg"
        />
      </footer>
    </div>
  );
}
