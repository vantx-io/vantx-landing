import json, re, pathlib, unittest
from html.parser import HTMLParser
ROOT=pathlib.Path(__file__).resolve().parents[1]/'landing'
class Page(HTMLParser):
    def __init__(self,html):
        super().__init__(); self.ids=[]; self.keys=[]; self.refs=[]; self.h1=0
        self.feed(html)
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='h1': self.h1+=1
        if 'id' in a: self.ids.append(a['id'])
        for key in ['data-i18n','data-i18n-aria','data-i18n-html']:
            if key in a: self.keys.append(a[key])
        for key in ('href','src'):
            if tag in ('a','link','img','script') and a.get(key): self.refs.append(a[key])
class LandingAudit(unittest.TestCase):
    def test_preview_configuration(self):
        config=json.loads((ROOT.parent/'wrangler.jsonc').read_text())
        self.assertEqual(config['name'],'vantx-landing')
        self.assertEqual(config['assets']['directory'],'landing')
        self.assertEqual(config.get('previews'),{})

    def test_partner_pages(self):
        sitemap=(ROOT/'sitemap.xml').read_text()
        for prefix in ('','es/'):
            html=(ROOT/(prefix+'partners.html')).read_text()
            url='https://vantx.io/'+prefix+'partners'
            self.assertIn(f'rel="canonical" href="{url}"',html)
            self.assertIn('hreflang="en" href="https://vantx.io/partners"',html)
            self.assertIn('hreflang="es" href="https://vantx.io/es/partners"',html)
            self.assertIn(f'<loc>{url}</loc>',sitemap)

    def test_assessment_pages(self):
        sitemap=(ROOT/'sitemap.xml').read_text()
        for prefix in ('','es/'):
            html=(ROOT/(prefix+'resources/technology-assessment.html')).read_text()
            url='https://vantx.io/'+prefix+'resources/technology-assessment'
            self.assertIn(f'rel="canonical" href="{url}"',html)
            self.assertIn(f'<loc>{url}</loc>',sitemap)
            self.assertIn('hreflang="es" href="https://vantx.io/es/resources/technology-assessment"',html)
            self.assertIn('hreflang="en" href="https://vantx.io/resources/technology-assessment"',html)
            self.assertEqual(html.count('<fieldset>'),6)
            self.assertNotIn('action=',html)

    def test_labs_discovery(self):
        for path in ('index.html','partials/nav.html','partials/footer.html'):
            html=(ROOT/path).read_text()
            self.assertIn('data-localized-route="/labs"',html,path)
        for prefix in ('','es/'):
            self.assertIn('href="/'+prefix+'resources/business-impact-calculator"',(ROOT/(prefix+'products/optimize.html')).read_text())
        self.assertIn('hreflang="es"',(ROOT/'js/i18n.js').read_text())
        self.assertIn('window.location.assign(u.pathname',(ROOT/'js/partials.js').read_text())

    def test_labs_pages(self):
        sitemap=(ROOT/'sitemap.xml').read_text()
        for route in ('labs','resources/business-impact-calculator'):
            for prefix in ('','es/'):
                html=(ROOT/(prefix+route+('index.html' if route.endswith('/') else '.html'))).read_text()
                self.assertIn(f'rel="canonical" href="https://vantx.io/{prefix}{route}"',html)
                self.assertIn(f'hreflang="en" href="https://vantx.io/{route}"',html)
                self.assertIn(f'hreflang="es" href="https://vantx.io/es/{route}"',html)
                self.assertIn(f'<loc>https://vantx.io/{prefix}{route}</loc>',sitemap)
                if route.startswith('resources/'):
                    self.assertEqual(html.count('data-impact-field='),9)
                    self.assertNotIn('<form',html)

    def test_executive_discovery(self):
        home=(ROOT/'index.html').read_text()
        footer=(ROOT/'partials/footer.html').read_text()
        for route in ('/executives/','/portfolio'):
            self.assertIn(f'data-localized-route="{route}"',home)
            self.assertIn(f'data-localized-route="{route}"',footer)
        for role in ('ceo','cfo','cto'):
            self.assertIn(f'data-localized-route="/executives/{role}"',home)

    def test_executive_portfolio(self):
        sitemap=(ROOT/'sitemap.xml').read_text()
        for route in ('executives/','executives/ceo','executives/cfo','executives/cto','portfolio'):
            for prefix in ('','es/'):
                html=(ROOT/(prefix+route+('index.html' if route.endswith('/') else '.html'))).read_text()
                self.assertIn(f'rel="canonical" href="https://vantx.io/{prefix}{route}"',html)
                self.assertIn(f'hreflang="en" href="https://vantx.io/{route}"',html)
                self.assertIn(f'hreflang="es" href="https://vantx.io/es/{route}"',html)
                self.assertIn(f'<loc>https://vantx.io/{prefix}{route}</loc>',sitemap)
        self.assertIn('not attributed client success stories',(ROOT/'portfolio.html').read_text())
        self.assertIn('no casos de éxito atribuidos',(ROOT/'es/portfolio.html').read_text())

    def test_intake_discovery(self):
        for path in ('index.html','partials/nav.html','partials/footer.html'):
            self.assertIn('data-localized-route="/contact"',(ROOT/path).read_text(),path)
        for prefix in ('','es/'):
            for route,source in (('labs','labs'),('resources/business-impact-calculator','impact'),('resources/cloud-savings-calculator','cloud'),('resources/technology-assessment','assessment'),('partners','partner'),('portfolio','portfolio'),('executives/ceo','ceo'),('executives/cfo','cfo'),('executives/cto','cto'),('products/optimize','optimize')):
                self.assertIn(f'href="/{prefix}contact?source={source}"',(ROOT/(prefix+route+'.html')).read_text(),route)

    def test_cal_booking_is_opt_in(self):
        for prefix in ('','es/'):
            html=(ROOT/(prefix+'contact.html')).read_text()
            self.assertIn('id="booking-options" hidden',html)
            self.assertEqual(html.count('data-cal-booking='),3)
            self.assertIn('/js/cal-booking.js',html)
            self.assertNotIn('https://cal.com/',html)
        self.assertIn('section.hidden=!visible',(ROOT/'js/cal-booking.js').read_text())

    def test_commercial_intake(self):
        sitemap=(ROOT/'sitemap.xml').read_text()
        for prefix in ('','es/'):
            html=(ROOT/(prefix+'contact.html')).read_text()
            self.assertIn(f'rel="canonical" href="https://vantx.io/{prefix}contact"',html)
            self.assertIn('hreflang="en" href="https://vantx.io/contact"',html)
            self.assertIn('hreflang="es" href="https://vantx.io/es/contact"',html)
            self.assertIn(f'<loc>https://vantx.io/{prefix}contact</loc>',sitemap)
            self.assertEqual(html.count('data-intake-field='),5)
            self.assertNotIn('<form',html)

    def test_pages(self):
        langs=[json.loads((ROOT/'i18n'/f'{lang}.json').read_text()) for lang in ('en','es')]
        pages=['index.html','partners.html','labs.html','portfolio.html','contact.html','about/mission.html','partials/nav.html','partials/footer.html']
        for folder in ('services','products','resources','executives','es'):
            pages.extend(str(p.relative_to(ROOT)) for p in (ROOT/folder).rglob('*.html'))
        for relative in pages:
            file=ROOT/relative
            html=file.read_text()
            self.assertNotIn('calendly.com',html.lower(),relative)
            self.assertNotIn('js-calendly-trigger',html,relative)
            page=Page(html)
            if not relative.startswith('partials/'):
                self.assertEqual(page.h1,1,relative)
                self.assertEqual(len(page.ids),len(set(page.ids)),relative)
                self.assertIn('main-content',page.ids)
                self.assertNotIn('buy.stripe.com/test_',html)
            for key in page.keys:
                for lang in langs:
                    obj=lang
                    for part in key.split('.'):
                        obj=obj[int(part)] if isinstance(obj,list) else obj[part]
                    self.assertTrue(isinstance(obj,str) and obj.strip(),key)
            for link in page.refs:
                if re.match(r'^(?:[a-z]+:|//)',link) or '{{BASE}}' in link: continue
                path,_,fragment=link.partition('#')
                path=path.split('?')[0]
                target=(ROOT/path.lstrip('/') if path.startswith('/') else file.parent/path) if path else file
                if target.is_dir(): target=target/'index.html'
                elif not target.is_file() and not target.suffix: target=target.with_suffix('.html')
                self.assertTrue(target.is_file(),link)
                if fragment and target.suffix=='.html': self.assertIn(fragment,Page(target.read_text()).ids,link)
            nav_html=(ROOT/'partials/nav.html').read_text() if relative!='partials/nav.html' else html
            self.assertIn('vantx-logo-horizontal-white.webp',html+nav_html)
            self.assertIn('vantx-logo-horizontal-white-sm.png',html+nav_html)
if __name__=='__main__': unittest.main()
