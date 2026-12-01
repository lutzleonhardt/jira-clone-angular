import { IssueCommentComponent } from './issue-comment.component';

describe('IssueCommentComponent', () => {
  let component: IssueCommentComponent;
  let focus: ReturnType<typeof vi.fn>;

  const press = (init: Partial<KeyboardEvent>) =>
    component.keyEvent({ target: document.body, ...init } as KeyboardEvent);

  beforeEach(() => {
    component = new IssueCommentComponent({} as any, {} as any);
    component.createMode = true;
    focus = vi.fn();
    component.commentBoxRef = { nativeElement: { focus } } as any;
  });

  it('focuses the comment box on lowercase m', () => {
    press({ key: 'm' });
    expect(focus).toHaveBeenCalled();
    expect(component.isEditing).toBe(true);
  });

  it('still works with Shift+M', () => {
    press({ key: 'M', shiftKey: true });
    expect(component.isEditing).toBe(true);
  });

  it('ignores m while typing in a text field', () => {
    press({ key: 'm', target: document.createElement('textarea') });
    expect(component.isEditing).toBeFalsy();
  });

  it('ignores m with ctrl', () => {
    press({ key: 'm', ctrlKey: true });
    expect(component.isEditing).toBeFalsy();
  });
});
