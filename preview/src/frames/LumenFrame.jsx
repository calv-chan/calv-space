import { Button, Card, Flex, Heading, Text } from "@radix-ui/themes";
import { useLocale } from "../locale.jsx";

const copy = {
  en: {
    surface: "Day-of travel · push / in-app alert",
    title: "Connection may be affected",
    body: "Your inbound flight is delayed. This may affect your connection. Check options in the app or speak with staff at the transfer desk.",
    primary: "View options",
    secondary: "Transfer desk info",
  },
  "zh-HK": {
    surface: "當日行程 · 推送／應用內提示",
    title: "轉機可能受影響",
    body: "你的入境航班延誤，可能影響轉機。請在應用程式查看選項，或到轉機櫃台查詢。",
    primary: "查看選項",
    secondary: "轉機櫃台資料",
  },
};

export function LumenFrame() {
  const { locale } = useLocale();
  const t = copy[locale];

  return (
    <Flex direction="column" gap="3">
      <Text size="1" color="gray">
        {t.surface}
      </Text>
      {/* Compact alert strip — calm, not marketing */}
      <Card size="2" style={{ borderLeft: "3px solid var(--gray-8)" }}>
        <Flex direction="column" gap="2">
          <Text size="1" color="gray">
            Lumen Route · fictional · plain text
          </Text>
          <Heading size="3">{t.title}</Heading>
          <Text as="p" size="2">
            {t.body}
          </Text>
          <Flex gap="2" wrap="wrap" mt="1">
            <Button size="2">{t.primary}</Button>
            <Button size="2" variant="outline">
              {t.secondary}
            </Button>
          </Flex>
        </Flex>
      </Card>
      <Text size="1" color="gray">
        Source: work/lumen-route-irregular-ops · illustrative placement only
      </Text>
    </Flex>
  );
}
