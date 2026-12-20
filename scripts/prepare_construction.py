"""Prepare the website figure from the editable one-slide construction diagram.

Export the supplied PPTX with LibreOffice Impress' SVG filter, then run
python3 scripts/prepare_construction.py path/to/slide.pptx path/to/slide.svg
The browser script and the original-size still share exactly the same drawing.
"""
from base64 import b64encode
from pathlib import Path
import json
import re
import sys
from xml.etree import ElementTree as ET
from zipfile import ZipFile

SVG = 'http://www.w3.org/2000/svg'
XLINK = 'http://www.w3.org/1999/xlink'
ET.register_namespace('', SVG)
ET.register_namespace('xlink', XLINK)
assets = Path(__file__).resolve().parents[1] / 'assets'


def clean(node):
    """Keep the slide's visible objects and internal paint servers only."""
    if node.tag.split('}')[-1] not in {
        'g','defs','linearGradient','stop','path','image','rect','text','tspan','clipPath','mask'
    }:
        raise ValueError(node.tag)
    for attr, value in list(node.attrib.items()):
        if attr == 'class' or (attr == 'id' and value.startswith('id')):
            del node.attrib[attr]
        elif attr == 'id':
            node.set(attr,'pb-slide-'+value)
        elif 'url(#' in value:
            node.set(attr,value.replace('url(#','url(#pb-slide-'))
        elif attr.split('}')[-1].startswith('on') or (attr.endswith('href') and not value.startswith('data:image/png;base64,')):
            raise ValueError(attr)
    if node.text and not node.text.strip() and not node.tag.endswith('tspan'):
        node.text = None
    node.tail = None
    for child in list(node):
        if child.get('class') == 'BoundingBox' or child.tag.endswith('}use'):
            node.remove(child)
        else:
            clean(child)


def export(deck, drawing):
    root = ET.parse(drawing).getroot()
    page = max(root.findall('.//{*}g[@class="Page"]'),key=len)
    with ZipFile(deck) as ppt:
        objects = ET.fromstring(ppt.read('ppt/slides/slide1.xml')).find('.//{*}spTree')
        formula = b64encode(ppt.read('ppt/media/image3.png')).decode('ascii')
    if len(page) != len(objects)-2 or len(page) != 338 or root.get('viewBox') != '0 0 34369 14450':
        raise ValueError('Recheck the slide object order and coordinate system before replacing the artwork.')
    # Retain the object order. Group transforms from the PowerPoint export
    # are already in absolute slide coordinates.
    for i, shape in enumerate(page,2):
        expected = ''.join(t.text or '' for t in objects[i].findall('.//{*}t'))
        actual = ''.join(t.text or '' for t in shape.findall('.//{*}tspan') if not len(t))
        if expected != actual and i not in (177,183,214):
            raise ValueError(f'Object {i} no longer matches the slide')
        # The generic SVG exporter clips two Office math fallback images.
        # Preserve the actual equation bitmap embedded in the supplied source.
        if i == 214:
            shape.clear()
            ET.SubElement(shape,'{'+SVG+'}image',{
                'x':'8733','y':'2590','width':'3672','height':'308',
                '{'+XLINK+'}href':'data:image/png;base64,'+formula})
        if i == 177:
            # The authoring app places this label on one line inside its arrow.
            shape.clear()
            text = ET.SubElement(shape,'{'+SVG+'}text',{
                'x':'4230','y':'12305','fill':'#1b3424','text-anchor':'middle',
                'font-family':'Times New Roman,serif','font-style':'italic',
                'font-weight':'700','font-size':'325','textLength':'3490',
                'lengthAdjust':'spacingAndGlyphs'})
            text.text='Raw Task T'
            sub=ET.SubElement(text,'{'+SVG+'}tspan',{'font-size':'225','dy':'60'})
            sub.text='0'
            ET.SubElement(text,'{'+SVG+'}tspan',{'dy':'-60'}).text=' Proposal'
        # The export double-paints the dark shadow behind the translucent
        # recovery funnel. Its own gradient is present in the source.
        if i == 188:
            for el in list(shape[0]):
                if el.find('{*}image') is not None:
                    shape[0].remove(el)
                if 'mask:' in el.get('style',''):
                    el.attrib.pop('style')
        clean(shape)
        shape.set('data-ppt',str(i))
    output=ET.Element('{'+SVG+'}svg',{'viewBox':root.get('viewBox'),'width':'1560','height':'656',
        'fill-rule':'evenodd','stroke-width':'28.222','stroke-linejoin':'round',
        'xml:space':'preserve','role':'img','aria-label':'ProfessionalBench task construction'})
    output.extend(page)
    markup=ET.tostring(output, encoding='unicode')
    if re.search(r'(?:href="(?!data:image/png;base64,)|url\((?!#))',markup):
        raise ValueError('Unsupported resource reference in source')
    (assets/'construction-slide.svg').write_text(markup+'\n')
    # Inline the same file so file:// previews can animate individual nodes
    # without an HTTP request or cross-document SVG references.
    (assets/'construction-slide.js').write_text(
        '// Generated from the supplied PowerPoint by scripts/prepare_construction.py\n'
        'const constructionSlide = '+json.dumps(markup,ensure_ascii=False)+';\n')


if __name__ == '__main__':
    export(*sys.argv[1:])
