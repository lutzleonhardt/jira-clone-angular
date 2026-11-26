import { AppComponent } from '@trungk18/app.component';

describe('AppComponent', () => {
  let component: AppComponent;

  const projectQuery: any = {};
  const changeDetectorRef: any = {
    detectChanges: vi.fn()
  };
  const projectService: any = {
    setLoading: vi.fn()
  };

  beforeEach(() => {
    component = new AppComponent(
      projectQuery,
      changeDetectorRef,
      projectService
    );
  });
  it('should be able to set Loading', () => {
    expect(projectService.setLoading).toHaveBeenCalledWith(true);
  });
  it('should be able to make ng After View Init', () => {
    component.ngAfterViewInit();
    expect(changeDetectorRef.detectChanges).toHaveBeenCalled();
  });
});
