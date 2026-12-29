import { render } from '@testing-library/react';
import QuestionWrapper from './QuestionWrapper';

it('QuestionWrapper renders correctly', () => {
  const { container } = render(<QuestionWrapper>content</QuestionWrapper>);
  expect(container.firstChild).toBeTruthy();
});
