import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TaskCard } from '../presentation/components/molecule/TaskCard/TaskCard';
import { renderWithProviders } from '../test-utils';
import { ITask } from '../domain/task/entities/ITask';
import { TaskStatus } from '../domain/task/enums/TaskStatus';
import { TaskPriority } from '../domain/task/enums/TaskPriority';

const mockTask: ITask = {
  _id: '1',
  title: 'Test Task',
  description: 'Test Description',
  status: TaskStatus.TODO,
  priority: TaskPriority.HIGH,
  userId: 'user123',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

describe('TaskCard', () => {
  it('renders task details correctly', () => {
    renderWithProviders(<TaskCard task={mockTask} />);
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('High Priority')).toBeInTheDocument();
  });

  it('calls onEdit when edit button is clicked', async () => {
    const user = userEvent.setup();
    const mockOnEdit = vi.fn();
    renderWithProviders(<TaskCard task={mockTask} onEdit={mockOnEdit} />);
    
    // In actual app, the edit button is shown on hover, but testing library can still find it and click it
    // Wait, the edit button is hidden until hover unless opacity is ignored by testing library
    // We can just click the button because JSDOM doesn't do real CSS opacity checks usually, 
    // but better to find it by role.
    const editBtn = screen.getByRole('button', { name: /edit task/i });
    expect(editBtn).toBeInTheDocument();
    
    // If there are multiple buttons (edit/delete)
    const buttons = screen.getAllByRole('button', { hidden: true });
    // Assuming edit is the first one
    await user.click(buttons[0]);
    expect(mockOnEdit).toHaveBeenCalled();
  });

  it('renders rich text as safe plain text', () => {
    renderWithProviders(
      <TaskCard
        task={{ ...mockTask, description: '<img src="invalid" onerror="alert(1)"><strong>Safe description</strong>' }}
      />
    );

    expect(screen.getByText('Safe description')).toBeInTheDocument();
    expect(document.querySelector('img')).not.toBeInTheDocument();
  });

  it('calls onClick when card is clicked', async () => {
    const user = userEvent.setup();
    const mockOnClick = vi.fn();
    renderWithProviders(<TaskCard task={mockTask} onClick={mockOnClick} />);
    
    // The card is a div with title text inside
    const cardTitle = screen.getByText('Test Task');
    await user.click(cardTitle);
    expect(mockOnClick).toHaveBeenCalled();
  });
});
