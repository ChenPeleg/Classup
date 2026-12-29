import { render } from '@testing-library/react';
import SummaryText from './SummaryText';

describe('<SummaryText>', () => {
  it('renders correctly', () => {
    const { container } = render(<SummaryText>Well done</SummaryText>);
    expect(container.firstChild).toBeTruthy();
  });
});
