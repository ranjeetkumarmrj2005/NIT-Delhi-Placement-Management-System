import { useState } from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DataTable, FilterBar, StatusIndicator } from '../index';

interface SampleRecord {
  id: string;
  name: string;
  count: number;
  staffSecretNote: string;
  status: 'verified' | 'pending';
}

const SAMPLE_ROWS: readonly SampleRecord[] = [
  {
    id: 'r1',
    name: 'Apex Systems',
    count: 42,
    staffSecretNote: 'Staff-only HR follow-up',
    status: 'verified',
  },
  {
    id: 'r2',
    name: 'CloudWave Labs',
    count: 19,
    staffSecretNote: 'Pending approval check',
    status: 'pending',
  },
];

describe('Stage 1 Task 1.7 Batch 1.7.2 DataTable and FilterBar', () => {
  it('renders FilterBar with role-filtered dropdowns, result summary, disabled controls, and active filter reset', () => {
    const onSearchChange = vi.fn();
    const onStatusChange = vi.fn();
    const onClearFilters = vi.fn();

    const { rerender } = render(
      <FilterBar
        searchValue=""
        onSearchChange={onSearchChange}
        onClearFilters={onClearFilters}
        resultSummary="2 of 2 shown"
        filters={[
          {
            id: 'status-select',
            label: 'Status filter',
            value: 'all',
            onChange: onStatusChange,
            options: [
              { value: 'all', label: 'All' },
              { value: 'verified', label: 'Verified' },
            ],
          },
          {
            id: 'restricted-staff-filter',
            label: 'Internal Coordinator Filter',
            value: 'all',
            hidden: true,
            onChange: vi.fn(),
            options: [{ value: 'all', label: 'All Staff' }],
          },
        ]}
      />,
    );

    expect(
      screen.queryByLabelText('Internal Coordinator Filter'),
    ).not.toBeInTheDocument();
    expect(screen.getByText('2 of 2 shown')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Clear Filters' }),
    ).toBeDisabled();

    rerender(
      <FilterBar
        searchValue="Apex"
        onSearchChange={onSearchChange}
        onClearFilters={onClearFilters}
        filters={[
          {
            id: 'status-select',
            label: 'Status filter',
            value: 'verified',
            onChange: onStatusChange,
            options: [
              { value: 'all', label: 'All' },
              { value: 'verified', label: 'Verified' },
            ],
          },
        ]}
      />,
    );

    const clearBtn = screen.getByRole('button', { name: 'Clear Filters' });
    expect(clearBtn).toBeEnabled();
    fireEvent.click(clearBtn);
    expect(onClearFilters).toHaveBeenCalledTimes(1);

    rerender(
      <FilterBar
        searchValue="Apex"
        onSearchChange={onSearchChange}
        onClearFilters={onClearFilters}
        disabled
        filters={[
          {
            id: 'status-select',
            label: 'Status filter',
            value: 'verified',
            onChange: onStatusChange,
            options: [{ value: 'verified', label: 'Verified' }],
          },
        ]}
      />,
    );

    expect(screen.getByLabelText('Search records')).toBeDisabled();
    expect(screen.getByLabelText('Status filter')).toBeDisabled();
    expect(
      screen.getByRole('button', { name: 'Clear Filters' }),
    ).toBeDisabled();
  });

  it('renders DataTable with accessible headers, role-hidden columns excluded, tabular numeric alignment, and keyboard row activation', () => {
    const onRowClick = vi.fn();

    render(
      <DataTable
        ariaLabel="Sample drives table"
        caption="Drives table caption"
        rows={SAMPLE_ROWS}
        getRowKey={(row) => row.id}
        onRowClick={onRowClick}
        columns={[
          { key: 'name', header: 'Company', render: (row) => row.name },
          {
            key: 'count',
            header: 'Applicants',
            align: 'right',
            monospace: true,
            render: (row) => row.count,
          },
          {
            key: 'restrictedNote',
            header: 'Staff Only Note',
            hidden: true,
            render: (row) => row.staffSecretNote,
          },
          {
            key: 'status',
            header: 'Status',
            render: (row) => <StatusIndicator status={row.status} size="sm" />,
          },
        ]}
      />,
    );

    const table = screen.getByRole('table', { name: 'Sample drives table' });
    expect(within(table).getByText('Drives table caption')).toBeInTheDocument();
    expect(
      within(table).getByRole('columnheader', { name: 'Company' }),
    ).toBeInTheDocument();
    expect(
      within(table).queryByRole('columnheader', { name: 'Staff Only Note' }),
    ).not.toBeInTheDocument();
    expect(screen.queryByText('Staff-only HR follow-up')).not.toBeInTheDocument();

    const numericCell = within(table).getByText('42').closest('td');
    expect(numericCell).toHaveClass('font-mono', 'tabular-nums', 'text-right');

    const firstRow = screen.getByText('Apex Systems').closest('tr')!;
    fireEvent.keyDown(firstRow, { key: 'Enter' });
    expect(onRowClick).toHaveBeenCalledWith(SAMPLE_ROWS[0]);
  });

  it('supports DataTable loading, error retry, empty, and disabled states', () => {
    const onRetry = vi.fn();
    const onRowClick = vi.fn();
    const baseColumns = [
      { key: 'name', header: 'Company', render: (row: SampleRecord) => row.name },
    ];

    const { rerender } = render(
      <DataTable
        ariaLabel="State table"
        columns={baseColumns}
        rows={SAMPLE_ROWS}
        getRowKey={(r) => r.id}
        isLoading
        loadingRows={3}
        loadingLabel="Loading rows"
      />,
    );

    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByText('Loading rows')).toBeInTheDocument();
    expect(screen.queryByText('Apex Systems')).not.toBeInTheDocument();

    rerender(
      <DataTable
        ariaLabel="State table"
        columns={baseColumns}
        rows={SAMPLE_ROWS}
        getRowKey={(r) => r.id}
        error={{
          title: 'Load failed',
          description: 'Unable to fetch records.',
          onRetry,
        }}
      />,
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Load failed');
    fireEvent.click(screen.getByRole('button', { name: 'Try Again' }));
    expect(onRetry).toHaveBeenCalledTimes(1);

    rerender(
      <DataTable
        ariaLabel="State table"
        columns={baseColumns}
        rows={[]}
        getRowKey={(r) => r.id}
        emptyState={{
          title: 'No rows found',
          description: 'Try another filter.',
        }}
      />,
    );
    expect(screen.getByText('No rows found')).toBeInTheDocument();

    rerender(
      <DataTable
        ariaLabel="State table"
        columns={baseColumns}
        rows={SAMPLE_ROWS}
        getRowKey={(r) => r.id}
        disabled
        onRowClick={onRowClick}
      />,
    );
    const disabledRow = screen.getByText('Apex Systems').closest('tr')!;
    expect(disabledRow).not.toHaveAttribute('tabindex');
    fireEvent.click(disabledRow);
    expect(onRowClick).not.toHaveBeenCalled();
  });

  it('filters DataTable rows live via FilterBar and restores all rows on Clear Filters', () => {
    function Harness() {
      const [query, setQuery] = useState('');
      const [status, setStatus] = useState('all');

      const filtered = SAMPLE_ROWS.filter((row) => {
        const matchQuery =
          query.trim() === '' ||
          row.name.toLowerCase().includes(query.trim().toLowerCase());
        const matchStatus = status === 'all' || row.status === status;
        return matchQuery && matchStatus;
      });

      return (
        <div>
          <FilterBar
            searchValue={query}
            onSearchChange={setQuery}
            filters={[
              {
                id: 'harness-status',
                label: 'Status',
                value: status,
                onChange: setStatus,
                options: [
                  { value: 'all', label: 'All' },
                  { value: 'verified', label: 'Verified' },
                  { value: 'pending', label: 'Pending' },
                ],
              },
            ]}
            onClearFilters={() => {
              setQuery('');
              setStatus('all');
            }}
            resultSummary={`${filtered.length} matching`}
          />
          <DataTable
            ariaLabel="Filtered harness table"
            rows={filtered}
            getRowKey={(r) => r.id}
            columns={[
              { key: 'name', header: 'Company', render: (r) => r.name },
            ]}
          />
        </div>
      );
    }

    render(<Harness />);

    expect(screen.getByText('2 matching')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Search records'), {
      target: { value: 'Cloud' },
    });
    expect(screen.getByText('1 matching')).toBeInTheDocument();
    expect(screen.queryByText('Apex Systems')).not.toBeInTheDocument();
    expect(screen.getByText('CloudWave Labs')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Clear Filters' }));
    expect(screen.getByText('2 matching')).toBeInTheDocument();
    expect(screen.getByText('Apex Systems')).toBeInTheDocument();
    expect(screen.getByText('CloudWave Labs')).toBeInTheDocument();
  });

  it('exposes a keyboard-focusable horizontal scroll region only when overflowing and active', () => {
    let clientWidthValue = 800;
    let scrollWidthValue = 600;

    const clientWidthSpy = vi
      .spyOn(HTMLElement.prototype, 'clientWidth', 'get')
      .mockImplementation(() => clientWidthValue);
    const scrollWidthSpy = vi
      .spyOn(HTMLElement.prototype, 'scrollWidth', 'get')
      .mockImplementation(() => scrollWidthValue);

    try {
      const { rerender } = render(
        <DataTable
          ariaLabel="Eligible drives"
          rows={SAMPLE_ROWS}
          getRowKey={(r) => r.id}
          columns={[
            { key: 'name', header: 'Company', render: (r) => r.name },
            { key: 'count', header: 'Openings', render: (r) => r.count },
          ]}
        />,
      );

      // No unnecessary tab stop or scroll region when table fits container
      expect(
        screen.queryByRole('region', { name: 'Eligible drives horizontal scroll' }),
      ).not.toBeInTheDocument();
      const table = screen.getByRole('table', { name: 'Eligible drives' });
      const scrollWrapper = table.parentElement as HTMLElement;
      expect(scrollWrapper).toHaveClass('overflow-x-auto');
      expect(scrollWrapper).not.toHaveAttribute('tabindex');

      // Simulate narrow mobile viewport where table overflows horizontally
      clientWidthValue = 320;
      scrollWidthValue = 640;
      fireEvent(window, new Event('resize'));

      const scrollRegion = screen.getByRole('region', {
        name: 'Eligible drives horizontal scroll',
      });
      expect(scrollRegion).toBe(scrollWrapper);
      expect(scrollRegion).toHaveAttribute('tabindex', '0');

      // Disabled table removes scroll region tab stop even while overflowing
      rerender(
        <DataTable
          ariaLabel="Eligible drives"
          rows={SAMPLE_ROWS}
          getRowKey={(r) => r.id}
          disabled
          columns={[
            { key: 'name', header: 'Company', render: (r) => r.name },
            { key: 'count', header: 'Openings', render: (r) => r.count },
          ]}
        />,
      );

      expect(
        screen.queryByRole('region', { name: 'Eligible drives horizontal scroll' }),
      ).not.toBeInTheDocument();
      expect(scrollWrapper).not.toHaveAttribute('tabindex');
    } finally {
      clientWidthSpy.mockRestore();
      scrollWidthSpy.mockRestore();
    }
  });
});
