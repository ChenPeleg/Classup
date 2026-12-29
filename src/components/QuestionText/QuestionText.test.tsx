import { render } from '@testing-library/react';
import QuestionText from './QuestionText';

describe('<QuestionText>', () => {
  it('renders correctly', () => {
    const { container } = render(<QuestionText>What color is the sky?</QuestionText>);
    expect(container.firstChild).toBeTruthy();
  });
});
