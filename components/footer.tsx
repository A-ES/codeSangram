"use client";

import { useLocale } from "@/context/LocaleContext";

export default function Footer() {
  const { t } = useLocale();

  return (
    <footer className="bg-secondary/50 border-t border-border px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-lg flex items-center justify-center text-sm">
                🍓
              </div>
              <span className="font-semibold text-foreground">{t("nav.brand")} <span className="text-primary">{t("nav.brandAi")}</span></span>
            </div>
            <p className="text-muted-foreground text-sm">
              {t("footer.tagline")}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">{t("footer.product")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition">{t("footer.assessment")}</a></li>
              <li><a href="#" className="hover:text-foreground transition">{t("footer.funding")}</a></li>
              <li><a href="#" className="hover:text-foreground transition">{t("footer.schemes")}</a></li>
              <li><a href="#" className="hover:text-foreground transition">{t("footer.incubators")}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">{t("footer.resources")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition">{t("footer.documentation")}</a></li>
              <li><a href="#" className="hover:text-foreground transition">{t("footer.blog")}</a></li>
              <li><a href="#" className="hover:text-foreground transition">{t("footer.caseStudies")}</a></li>
              <li><a href="#" className="hover:text-foreground transition">{t("footer.faq")}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">{t("footer.legal")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition">{t("footer.privacy")}</a></li>
              <li><a href="#" className="hover:text-foreground transition">{t("footer.terms")}</a></li>
              <li><a href="#" className="hover:text-foreground transition">{t("footer.contact")}</a></li>
              <li><a href="#" className="hover:text-foreground transition">{t("footer.getInTouch")}</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
          <p>{t("footer.poweredBy")}</p>
          <p className="mt-2">{t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
