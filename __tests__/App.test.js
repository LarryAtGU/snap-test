import { render } from "@testing-library/react-native";
import App from "../App";
import { Text } from "react-native";

test("the dummy render testing", () => {
  const { toJSON } = render(<Text>This is a dummy test</Text>);
  expect(toJSON()).toMatchSnapshot();
});

test("test the App", () => {
  const { toJSON } = render(<App />);
  expect(toJSON()).toMatchSnapshot();
});
