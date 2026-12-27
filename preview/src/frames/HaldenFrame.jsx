import { Button, Card, Flex, Heading, Text } from "@radix-ui/themes";
import { useLocale } from "../locale.jsx";

const copy = {
  en: {
    surface: "Community · empty state",
    title: "No classes booked yet",
    body: "Browse nearby sessions or start a small group of your own.",
    primary: "Browse sessions",
    secondary: "Start a group",
  },
  "zh-HK": {
    surface: "社群 · 空白狀態",
    title: "你還沒有預留課程",
    body: "可以瀏覽附近的活動，或自己開一個小群組。",
    primary: "瀏覽活動",
    secondary: "開立群組",
  },
};

export function HaldenFrame() {
  const { locale } = useLocale();
  const t = copy[locale];

  return (
    <Flex direction="column" gap="3">
      <Text size="1" color="gray">
        {t.surface}
      </Text>
      {/* Roomier empty state — short sentences, two clear paths */}
      <Card size="3">
        <Flex direction="column" gap="4" align="start" py="2">
          <Text size="1" color="gray">
            Halden · fictional · plain text
          </Text>
          <Heading size="5">{t.title}</Heading>
          <Text as="p" size="3" style={{ maxWidth: "28rem" }}>
            {t.body}
          </Text>
          <Flex gap="2" wrap="wrap">
            <Button size="3">{t.primary}</Button>
            <Button size="3" variant="soft">
              {t.secondary}
            </Button>
          </Flex>
        </Flex>
      </Card>
      <Text size="1" color="gray">
        Source: work/halden-empty-and-push · illustrative placement only
      </Text>
    </Flex>
  );
}
