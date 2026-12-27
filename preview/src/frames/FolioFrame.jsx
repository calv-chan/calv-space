import { Button, Card, Flex, Heading, Text } from "@radix-ui/themes";
import { useLocale } from "../locale.jsx";

const copy = {
  en: {
    surface: "Application status",
    label: "Status",
    status: "Not selected",
    body: "This role has been filled. Update your profile or browse open roles that match your experience.",
    primary: "Update profile",
    secondary: "Browse open roles",
  },
  "zh-HK": {
    surface: "申請狀態",
    label: "狀態",
    status: "未獲選",
    body: "此職位已有人選。你可以更新檔案，或瀏覽其他符合經驗的職位空缺。",
    primary: "更新檔案",
    secondary: "瀏覽職位空缺",
  },
};

export function FolioFrame() {
  const { locale } = useLocale();
  const t = copy[locale];

  return (
    <Flex direction="column" gap="3">
      <Text size="1" color="gray">
        {t.surface}
      </Text>
      {/* Status panel — respectful, specific, no false cheer */}
      <Card size="2">
        <Flex direction="column" gap="3">
          <Text size="1" color="gray">
            Folio Lane · fictional · plain text
          </Text>
          <Flex direction="column" gap="1">
            <Text size="1" color="gray">
              {t.label}
            </Text>
            <Heading size="4">{t.status}</Heading>
          </Flex>
          <Text as="p" size="2">
            {t.body}
          </Text>
          <Flex gap="2" wrap="wrap">
            <Button size="2">{t.primary}</Button>
            <Button size="2" variant="outline">
              {t.secondary}
            </Button>
          </Flex>
        </Flex>
      </Card>
      <Text size="1" color="gray">
        Source: work/folio-lane-rejection · illustrative placement only · 職位空缺
      </Text>
    </Flex>
  );
}
