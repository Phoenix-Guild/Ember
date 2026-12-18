import { fireEvent, render } from '@testing-library/react-native';
import { CodeKeyboard } from '../src/components/CodeKeyboard';

describe('CodeKeyboard', () => {
  it('sends a pressed code key to its caller', async () => {
    const onKeyPress = jest.fn();
    const { getByLabelText } = await render(<CodeKeyboard onKeyPress={onKeyPress} />);

    fireEvent.press(getByLabelText('Insert ('));

    expect(onKeyPress).toHaveBeenCalledWith('(');
  });
});
