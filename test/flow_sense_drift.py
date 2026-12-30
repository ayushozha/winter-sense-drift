from playwright.sync_api import expect

def run(p,narrow,snap,out):
    q=p.locator
    def shot(n):
        p.evaluate("scrollTo(0,0)")
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
        snap("step"+str(n))
    expect(q("header strong")).to_have_text("Sense Drift")
    expect(q('.band')).to_have_count(3)
    shot(1)
    q('#change').click()
    expect(q('#output')).to_contain_text('storage')
    shot(2)
    q('#lines').fill(q('#lines').input_value()+'\n2026 | dark cloud in sky')
    expect(q('.band')).to_have_count(4)
    shot(3)
    q('#reset').click()
    expect(q('#output')).to_contain_text('cheese')
