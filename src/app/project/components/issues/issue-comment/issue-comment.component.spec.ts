import { of } from 'rxjs';
import { IssueCommentComponent } from './issue-comment.component';

describe('IssueCommentComponent keyEvent', () => {
  let component: IssueCommentComponent;
  let focus: ReturnType<typeof vi.fn>;

  const press = (init: Partial<KeyboardEvent> & { key: string }, target: EventTarget | null = document.body) =>
    ({ ctrlKey: false, metaKey: false, altKey: false, target, ...init }) as KeyboardEvent;

  beforeEach(() => {
    const authQuery: any = { user$: of({ id: '1' }) };
    component = new IssueCommentComponent(authQuery, {} as any);
    component.createMode = true;
    focus = vi.fn();
    component.commentBoxRef = { nativeElement: { focus } } as any;
  });

  it('focuses the comment box on plain "m"', () => {
    component.keyEvent(press({ key: 'm' }));
    expect(focus).toHaveBeenCalled();
    expect(component.isEditing).toBe(true);
  });

  it('still works with Shift+M', () => {
    component.keyEvent(press({ key: 'M', shiftKey: true }));
    expect(focus).toHaveBeenCalled();
    expect(component.isEditing).toBe(true);
  });

  it('ignores m with ctrl, meta or alt', () => {
    component.keyEvent(press({ key: 'm', ctrlKey: true }));
    component.keyEvent(press({ key: 'm', metaKey: true }));
    component.keyEvent(press({ key: 'm', altKey: true }));
    expect(focus).not.toHaveBeenCalled();
  });

  it('ignores m typed into a text field', () => {
    component.keyEvent(press({ key: 'm' }, document.createElement('textarea')));
    expect(focus).not.toHaveBeenCalled();
    expect(component.isEditing).toBeFalsy();
  });

  it('ignores other keys', () => {
    component.keyEvent(press({ key: 'n' }));
    expect(focus).not.toHaveBeenCalled();
  });
});
