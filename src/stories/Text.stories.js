
import {Text} from "./Text";

export default {
    title: 'Examples/Text',
    component: Text,
    argTypes: {},
    // tags: ['autodocs'],
};

export const Primary = {
    args: {
      primary: true,
      label: 'Text 1',
      label2: 'Text 2',
      fontSize: '10',
      direction: 'column',
    },
  };
