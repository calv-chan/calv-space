import { Button, Flex } from "@radix-ui/themes";
import { useLocale } from "./locale.jsx";

export function LocaleToggle() {
  const { locale, setLocale } = useLocale();

  return (
    <Flex gap="2" align="center">
      <Button size="1" variant={locale === "zh-HK" ? "solid" : "soft"} onClick={() => setLocale("zh-HK")}>
        zh-HK
      </Button>
      <Button size="1" variant={locale === "en" ? "solid" : "soft"} onClick={() => setLocale("en")}>
        EN
      </Button>
    </Flex>
  );
}
