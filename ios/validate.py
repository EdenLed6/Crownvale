"""Optional static validation. The actual Apple compiler must still check types and app resources."""
from pathlib import Path
import plistlib
import xml.etree.ElementTree as ET
from openstep_parser import OpenStepDecoder
from tree_sitter import Language, Parser
import tree_sitter_swift

root = Path(__file__).resolve().parent
project = root / 'Crownvale.xcodeproj'
doc = OpenStepDecoder.ParseFromString((project / 'project.pbxproj').read_text(encoding='utf-8'))
objects = doc['objects']
root_obj = objects[doc['rootObject']]
assert root_obj['isa'] == 'PBXProject'
target_id, = root_obj['targets']
target = objects[target_id]
assert target['productType'] == 'com.apple.product-type.application'
scheme = ET.parse(project / 'xcshareddata/xcschemes/Crownvale.xcscheme')
refs = scheme.findall('.//BuildableReference')
assert refs and all(n.get('BlueprintIdentifier') == target_id for n in refs)
for cfg in (root_obj, target):
    configs = objects[cfg['buildConfigurationList']]['buildConfigurations']
    assert {objects[i]['name'] for i in configs} == {'Debug', 'Release'}
for phase in target['buildPhases']:
    kind = objects[phase]['isa']
    entries = {objects[objects[i]['fileRef']]['path'] for i in objects[phase]['files']}
    assert all((root / name).exists() for name in entries), entries
    if kind == 'PBXSourcesBuildPhase':
        assert entries == {'Crownvale.swift'}
    if kind == 'PBXResourcesBuildPhase':
        assert entries == {'Checkpoint.js', 'Assets.xcassets', 'GameWeb', 'PrivacyInfo.xcprivacy'}
info = plistlib.loads((root / 'Info.plist').read_bytes())
assert info['UIApplicationSceneManifest']['UISceneConfigurations']['UIWindowSceneSessionRoleApplication'][0]['UISceneDelegateClassName'].endswith('.GameScene')
assert not plistlib.loads((root / 'PrivacyInfo.xcprivacy').read_bytes())['NSPrivacyTracking']
parser = Parser(Language(tree_sitter_swift.language()))
tree = parser.parse((root / 'Crownvale.swift').read_bytes())
assert not tree.root_node.has_error
print('PASS Swift grammar, Xcode project graph, scheme, file references, plists')

