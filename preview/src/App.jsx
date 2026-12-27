import { Link, Route, Routes } from "react-router-dom";
import { Box, Container, Flex, Heading, Separator, Text } from "@radix-ui/themes";
import { LocaleToggle } from "./LocaleToggle.jsx";
import { LumenFrame } from "./frames/LumenFrame.jsx";
import { HaldenFrame } from "./frames/HaldenFrame.jsx";
import { FolioFrame } from "./frames/FolioFrame.jsx";

export default function App() {
  return (
    <Container size="2" py="6" px="4">
      <Flex direction="column" gap="4">
        <Box>
          <Heading size="6">calv-space — string preview</Heading>
          <Text as="p" color="gray" size="2" mt="1">
            Illustrative chrome only. Strings from <code>work/</code> cases. Neutral Radix Themes —
            no real logos, brand fonts, or Company X lookalikes.
          </Text>
        </Box>
        <Flex justify="between" align="center" wrap="wrap" gap="3">
          <Flex gap="3" wrap="wrap">
            <Link to="/">Home</Link>
            <Link to="/lumen">Lumen · day-of</Link>
            <Link to="/halden">Halden · empty</Link>
            <Link to="/folio">Folio · status</Link>
          </Flex>
          <LocaleToggle />
        </Flex>
        <Separator size="4" />
        <Routes>
          <Route
            path="/"
            element={
              <Flex direction="column" gap="2">
                <Text as="p" size="3">
                  Three surfaces, one method. Default locale is <strong>zh-HK</strong> (HK-first);
                  switch anytime — preference is remembered in this browser.
                </Text>
                <Text as="p" size="2" color="gray">
                  Judgment (priority, scores, adaptation notes) still lives under <code>work/</code>.
                  This shell only places final strings.
                </Text>
              </Flex>
            }
          />
          <Route path="/lumen" element={<LumenFrame />} />
          <Route path="/halden" element={<HaldenFrame />} />
          <Route path="/folio" element={<FolioFrame />} />
        </Routes>
      </Flex>
    </Container>
  );
}
