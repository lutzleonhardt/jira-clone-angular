import { IssueCommentComponent } from './issue-comment.component';

describe('IssueCommentComponent keyEvent', () => {
  let component: IssueCommentComponent;
  let focus: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    component = new IssueCommentComponent({} as any, {} as any);
    component.createMode = true;
    focus = vi.fn();
    component.commentBoxRef = { nativeElement: { focus } } as any;
  });

  it('focuses the comment box on plain "m"', () => {
    component.keyEvent({ key: 'm' } as KeyboardEvent);
    expect(focus).toHaveBeenCalled();
    expect(component.isEditing).toBe(true);
  });

  it('still works with Shift+M', () => {
    component.keyEvent({ key: 'M', shiftKey: true } as KeyboardEvent);
    expect(focus).toHaveBeenCalled();
    expect(component.isEditing).toBe(true);
  });

  it('ignores m with Ctrl', () => {
    component.keyEvent({ key: 'm', ctrlKey: true } as KeyboardEvent);
    expect(focus).not.toHaveBeenCalled();
  });

  it('ignores m typed into a text field', () => {
    const input = document.createElement('input');
    component.keyEvent({ key: 'm', target: input } as unknown as KeyboardEvent);
    expect(focus).not.toHaveBeenCalled();
  });
});
