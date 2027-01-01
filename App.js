import React, { useState } from 'react';
import {
  SafeAreaView, StatusBar, View, Text, TextInput, Pressable,
  ScrollView, StyleSheet, Platform, KeyboardAvoidingView,
} from 'react-native';

const C = {
  bg: '#F0EDE1', ink: '#171717', blue: '#2548E8', surface: '#FDFCF7',
  muted: '#6F6C65', mutedLight: '#8A877F', white: '#FFFFFF', line: '#C9C5B9',
};
const OPTIONS = [
  { id: '01', title: "I'm packing", subtitle: 'A trip with a start and an end', icon: '▱' },
  { id: '02', title: 'My work week', subtitle: 'Five mornings, one rack', icon: '▦' },
  { id: '03', title: 'Something coming up', subtitle: 'One occasion, one outfit', icon: '✧' },
  { id: '04', title: 'Just everyday', subtitle: 'What I actually reach for', icon: '⌂' },
];
const RACK_ITEMS = [
  { id: '01', title: 'Tops', detail: 'Shirts, kurtas & more', icon: '♧', count: '12 pieces' },
  { id: '02', title: 'Bottoms', detail: 'Trousers, jeans & skirts', icon: '▤', count: '08 pieces' },
  { id: '03', title: 'Layers', detail: 'Jackets, coats & dupattas', icon: '◇', count: '05 pieces' },
  { id: '04', title: 'Shoes & extras', detail: 'Footwear and accessories', icon: '⌁', count: '07 pieces' },
];
const CATALOGUE_ITEMS = [
  { id: 'a', name: 'Everyday shirt', category: 'TOPS', color: '#D7D0C0', mark: '01' },
  { id: 'b', name: 'Classic trousers', category: 'BOTTOMS', color: '#B8B8A9', mark: '02' },
  { id: 'c', name: 'Printed kurta', category: 'TOPS', color: '#C9B7A4', mark: '03' },
  { id: 'd', name: 'Light outer layer', category: 'LAYERS', color: '#AAB5B4', mark: '04' },
];

function Header({ title, onBack }) {
  return <View style={styles.header}>
    {onBack ? <Pressable onPress={onBack} style={styles.backHit}><Text style={styles.backText}>← BACK</Text></Pressable> : null}
    <Text style={styles.headerTitle}>{title}</Text>
    <View style={styles.headerRule} />
  </View>;
}
function ContinueButton({ onPress, label = 'CONTINUE' }) {
  return <Pressable onPress={onPress} style={({ pressed }) => [styles.continueButton, pressed && styles.pressed]}>
    <View pointerEvents="none" style={styles.dashedInset} />
    <Text style={styles.continueText}>{label}</Text>
    <Text style={[styles.corner, styles.tl]}>＋</Text><Text style={[styles.corner, styles.tr]}>＋</Text>
    <Text style={[styles.corner, styles.bl]}>＋</Text><Text style={[styles.corner, styles.br]}>＋</Text>
  </Pressable>;
}
function OnboardingScreen({ onContinue, name, setName, gender, setGender }) {
  const genders = ['FEMALE', 'MALE', 'PREFER NOT TO SAY'];
  return <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <ScrollView contentContainerStyle={styles.screenContent} keyboardShouldPersistTaps="handled">
      <Header title="H E L L O" />
      <Text style={[styles.breadcrumb, { marginTop: 22 }]}>Hello / First things first</Text>
      <View style={{ marginTop: 12 }}><Text style={styles.headingXL}>What should I{'\n'}call you?</Text><View style={styles.underlineHello} /></View>
      <Text style={[styles.description, { marginTop: 12 }]}>Your name goes on your sets and looks; your gender picks which catalogue you see first. Nothing else.</Text>
      <View style={{ marginTop: 36 }}><Text style={styles.fieldLabel}>YOUR NAME *</Text>
        <TextInput value={name} onChangeText={setName} placeholder="Type your name" placeholderTextColor={C.mutedLight} style={styles.nameInput} returnKeyType="done" />
        <View style={styles.inputRule} /></View>
      <View style={{ marginTop: 32 }}><Text style={styles.fieldLabel}>GENDER *</Text>
        <View style={styles.genderRow}>{genders.map(g => <Pressable key={g} onPress={() => setGender(g)} style={[styles.genderChip, gender === g && styles.genderChipSelected]}>
          <Text numberOfLines={1} style={[styles.genderText, gender === g && styles.genderTextSelected]}>{g}</Text>
        </Pressable>)}</View>
        <Text style={[styles.description, { marginTop: 10 }]}>You can switch the catalogue any time.</Text></View>
      <View style={{ flexGrow: 1, minHeight: 48 }} /><ContinueButton onPress={onContinue} />
    </ScrollView>
  </KeyboardAvoidingView>;
}
function OccasionCard({ option, selected, onPress }) {
  const active = selected === option.id;
  return <Pressable onPress={onPress} style={[styles.optionCard, active && styles.optionCardSelected]}>
    <View style={[styles.iconBox, active && styles.iconBoxSelected]}><Text style={[styles.optionIcon, active && { color: C.white }]}>{option.icon}</Text></View>
    <View style={{ flex: 1 }}><Text style={[styles.optionNumber, active && { color: C.white }]}>{option.id}</Text>
      <Text style={[styles.optionTitle, active && { color: C.white }]}>{option.title}</Text>
      <Text style={[styles.optionSubtitle, active && { color: C.white }]}>{option.subtitle}</Text></View>
  </Pressable>;
}
function OccasionScreen({ onContinue, selected, setSelected }) {
  return <ScrollView contentContainerStyle={styles.screenContent}>
    <Header title="N E W  S E T" />
    <Text style={[styles.breadcrumb, { marginTop: 18 }]}>New set / Occasion</Text>
    <View style={{ marginTop: 10 }}><Text style={styles.headingLarge}>What do you need to{'\n'}get dressed for?</Text><View style={styles.underlineOccasion} /></View>
    <Text style={[styles.description, { marginTop: 8 }]}>One thing, not your whole wardrobe</Text>
    <View style={{ marginTop: 18, gap: 12 }}>{OPTIONS.map(option => <OccasionCard key={option.id} option={option} selected={selected} onPress={() => setSelected(option.id)} />)}</View>
    <Text style={styles.privacyNote}>POSHAQ NEVER ASKS YOU TO UPLOAD EVERYTHING.{'\n'}IT LEARNS YOUR CLOSET ONE USEFUL PROBLEM AT A TIME.</Text>
    <ContinueButton onPress={onContinue} />
  </ScrollView>;
}

// Screen 03 — Rack: choose the clothing categories to use for this set.
function RackScreen({ onBack, onContinue, selected, setSelected }) {
  const toggle = id => setSelected(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);
  return <ScrollView contentContainerStyle={styles.screenContent}>
    <Header title="S O M E T H I N G  C O M I N G  U P" onBack={onBack} />
    <Text style={[styles.breadcrumb, { marginTop: 18 }]}>New set / Rack</Text>
    <Text style={[styles.headingLarge, { marginTop: 12 }]}>Start with your{ '\n' }rack.</Text>
    <View style={[styles.underlineOccasion, { marginLeft: 4, width: 86 }]} />
    <Text style={[styles.description, { marginTop: 12 }]}>Choose the parts of your closet you want to look through. You can add more later.</Text>
    <View style={{ marginTop: 24, gap: 10 }}>
      {RACK_ITEMS.map(item => <Pressable key={item.id} onPress={() => toggle(item.id)} style={[styles.rackCard, selected.includes(item.id) && styles.rackCardActive]}>
        <View style={[styles.rackIcon, selected.includes(item.id) && styles.rackIconActive]}><Text style={[styles.rackIconText, selected.includes(item.id) && { color: C.white }]}>{item.icon}</Text></View>
        <View style={{ flex: 1 }}><Text style={[styles.optionNumber, selected.includes(item.id) && { color: C.white }]}>{item.id}  ·  {item.count}</Text>
          <Text style={[styles.optionTitle, selected.includes(item.id) && { color: C.white }]}>{item.title}</Text>
          <Text style={[styles.optionSubtitle, selected.includes(item.id) && { color: '#E4E8FF' }]}>{item.detail}</Text></View>
        <Text style={[styles.checkMark, selected.includes(item.id) && { color: C.white }]}>{selected.includes(item.id) ? '✓' : '+'}</Text>
      </Pressable>)}
    </View>
    <Text style={styles.privacyNote}>YOUR RACK IS YOURS. SELECT ONLY WHAT YOU WANT TO USE.</Text>
    <ContinueButton onPress={onContinue} label="OPEN CATALOGUE  →" />
  </ScrollView>;
}
function CatalogueScreen({ onBack, onContinue, selected, setSelected, filter, setFilter }) {
  const shown = filter === 'ALL' ? CATALOGUE_ITEMS : CATALOGUE_ITEMS.filter(x => x.category === filter);
  return <View style={{ flex: 1 }}><ScrollView contentContainerStyle={styles.screenContent}>
    <Header title="C A T A L O G U E" onBack={onBack} />
    <Text style={[styles.breadcrumb, { marginTop: 18 }]}>Your closet / Catalogue</Text>
    <Text style={[styles.headingLarge, { marginTop: 12 }]}>A closer look{ '\n'}at your pieces.</Text>
    <Text style={[styles.description, { marginTop: 10 }]}>Tap an item to add it to this set. This sample catalogue is ready for your own wardrobe photos.</Text>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
      {['ALL', 'TOPS', 'BOTTOMS', 'LAYERS'].map(f => <Pressable key={f} onPress={() => setFilter(f)} style={[styles.filterChip, filter === f && styles.filterChipActive]}><Text style={[styles.filterText, filter === f && { color: C.white }]}>{f}</Text></Pressable>)}
    </ScrollView>
    <View style={styles.catalogueGrid}>{shown.map(item => <Pressable key={item.id} onPress={() => setSelected(old => old.includes(item.id) ? old.filter(x => x !== item.id) : [...old, item.id])} style={styles.catalogueItem}>
      <View style={[styles.catalogueSwatch, { backgroundColor: item.color }, selected.includes(item.id) && styles.catalogueSwatchSelected]}>
        <Text style={styles.catalogueGarment}>{item.category === 'TOPS' ? '▱' : item.category === 'BOTTOMS' ? '╫' : '◇'}</Text>
        <Text style={styles.catalogueMark}>{selected.includes(item.id) ? '✓ SELECTED' : item.mark}</Text>
      </View><Text style={styles.catalogueName}>{item.name}</Text><Text style={styles.catalogueCategory}>{item.category}</Text>
    </Pressable>)}</View>
    <Text style={styles.privacyNote}>{selected.length} PIECE(S) SELECTED FOR YOUR SET</Text>
    <ContinueButton onPress={onContinue} label="BUILD MY SET  →" />
  </ScrollView></View>;
}
function YourSetsScreen({ onBack, onContinue, name, occasion, selectedCount }) {
  return <ScrollView contentContainerStyle={styles.screenContent}>
    <Header title="Y O U R  S E T S" onBack={onBack} />
    <Text style={[styles.breadcrumb, { marginTop: 18 }]}>Poshaq / Your sets</Text>
    <Text style={[styles.headingLarge, { marginTop: 12 }]}>A set that feels{ '\n'}like you{name ? `, ${name}.` : '.'}</Text>
    <Text style={[styles.description, { marginTop: 10 }]}>Your first outfit set is taking shape. You can edit these choices or keep building your closet.</Text>
    <View style={styles.setPreview}>
      <Text style={styles.setEyebrow}>YOUR NEW SET  /  001</Text>
      <Text style={styles.setTitle}>{OPTIONS.find(o => o.id === occasion)?.title || 'Your everyday edit'}</Text>
      <View style={styles.setPieces}><View style={[styles.setPiece, { backgroundColor: '#D7D0C0' }]}><Text style={styles.setPieceIcon}>▱</Text><Text style={styles.setPieceLabel}>TOP</Text></View>
        <View style={[styles.setPiece, { backgroundColor: '#B8B8A9' }]}><Text style={styles.setPieceIcon}>╫</Text><Text style={styles.setPieceLabel}>BOTTOM</Text></View>
        <View style={[styles.setPiece, { backgroundColor: '#C9B7A4' }]}><Text style={styles.setPieceIcon}>◇</Text><Text style={styles.setPieceLabel}>EXTRA</Text></View></View>
      <View style={styles.setFooter}><Text style={styles.setFooterText}>{selectedCount} PIECES SELECTED</Text><Text style={styles.setFooterText}>DRAFT · JUST NOW</Text></View>
    </View>
    <View style={styles.infoStrip}><Text style={styles.infoStripTitle}>A GOOD START</Text><Text style={styles.description}>Your set is a draft. Add real wardrobe photos to make it yours.</Text></View>
    <ContinueButton onPress={onContinue} label="MAKE AN EVERYDAY LOOK  →" />
  </ScrollView>;
}
function EverydayLookScreen({ onBack, onContinue, name }) {
  const [vibe, setVibe] = useState('COMFORTABLE');
  const vibes = ['COMFORTABLE', 'SMART', 'RELAXED'];
  return <ScrollView contentContainerStyle={styles.screenContent}>
    <Header title="E V E R Y D A Y  /  L O O K" onBack={onBack} />
    <Text style={[styles.breadcrumb, { marginTop: 18 }]}>Your sets / Everyday look</Text>
    <Text style={[styles.headingLarge, { marginTop: 12 }]}>What feels right{ '\n'}today{name ? `, ${name}?` : '?'}</Text>
    <Text style={[styles.description, { marginTop: 10 }]}>Choose a mood for your everyday look. You can change it whenever you like.</Text>
    <Text style={[styles.fieldLabel, { marginTop: 28 }]}>TODAY'S MOOD</Text>
    <View style={styles.vibeList}>{vibes.map(v => <Pressable key={v} onPress={() => setVibe(v)} style={[styles.vibeOption, vibe === v && styles.vibeOptionActive]}>
      <Text style={[styles.vibeText, vibe === v && { color: C.white }]}>{v}</Text><Text style={[styles.vibeCheck, vibe === v && { color: C.white }]}>{vibe === v ? '✓' : '○'}</Text>
    </Pressable>)}</View>
    <View style={styles.lookNote}><Text style={styles.setEyebrow}>YOUR LOOK WILL BE</Text><Text style={styles.lookNoteTitle}>{vibe.toLowerCase()} · easy to wear · yours</Text><Text style={styles.description}>A simple starting point built around the pieces you choose.</Text></View>
    <ContinueButton onPress={onContinue} label="ADD TO MY CLOSET  →" />
  </ScrollView>;
}
function AddToClosetScreen({ onBack, onDone, onSkip }) {
  const [itemName, setItemName] = useState('');
  const [category, setCategory] = useState('TOPS');
  const [added, setAdded] = useState(false);
  return <ScrollView contentContainerStyle={styles.screenContent}>
    <Header title="A D D  T O  C L O S E T" onBack={onBack} />
    <Text style={[styles.breadcrumb, { marginTop: 18 }]}>Your closet / Add a piece</Text>
    <Text style={[styles.headingLarge, { marginTop: 12 }]}>One piece at{ '\n'}a time.</Text>
    <Text style={[styles.description, { marginTop: 10 }]}>Add a clothing photo or enter a piece manually. Photo upload can be connected when the app's image-picker feature is added.</Text>
    <Pressable onPress={() => setAdded(true)} style={styles.uploadBox}>
      <Text style={styles.uploadPlus}>＋</Text><Text style={styles.uploadTitle}>{added ? 'PHOTO SLOT SELECTED' : 'ADD A PHOTO'}</Text>
      <Text style={styles.uploadCaption}>{added ? 'Connect an image picker to choose a photo.' : 'Tap here to prepare a photo slot'}</Text>
      <View style={styles.uploadDash} />
    </Pressable>
    <Text style={[styles.fieldLabel, { marginTop: 24 }]}>WHAT IS THIS PIECE?</Text>
    <TextInput value={itemName} onChangeText={setItemName} placeholder="e.g. White cotton shirt" placeholderTextColor={C.mutedLight} style={styles.closetInput} />
    <View style={styles.inputRule} />
    <Text style={[styles.fieldLabel, { marginTop: 24 }]}>CATEGORY</Text>
    <View style={styles.categoryRow}>{['TOPS', 'BOTTOMS', 'LAYERS', 'EXTRAS'].map(x => <Pressable key={x} onPress={() => setCategory(x)} style={[styles.categoryChip, category === x && styles.categoryChipActive]}><Text style={[styles.categoryChipText, category === x && { color: C.white }]}>{x}</Text></Pressable>)}</View>
    <ContinueButton onPress={() => onDone(itemName, category)} label="SAVE PIECE  →" />
    <Pressable onPress={onSkip} style={styles.skipButton}><Text style={styles.skipText}>SKIP FOR NOW</Text></Pressable>
  </ScrollView>;
}
function BottomNav({ active, onPress }) {
  const tabs = [{ id: 'sets', label: 'SETS', icon: '▦' }, { id: 'catalogue', label: 'CLOSET', icon: '▤' }, { id: 'look', label: 'LOOK', icon: '✧' }];
  return <View style={styles.bottomNav}>{tabs.map(t => <Pressable key={t.id} onPress={() => onPress(t.id)} style={styles.navItem}>
    <Text style={[styles.navIcon, active === t.id && { color: C.blue }]}>{t.icon}</Text><Text style={[styles.navLabel, active === t.id && { color: C.blue }]}>{t.label}</Text>
  </Pressable>)}</View>;
}
export default function App() {
  const [screen, setScreen] = useState('hello');
  const [name, setName] = useState('');
  const [gender, setGender] = useState('');
  const [occasion, setOccasion] = useState('03');
  const [rackSelected, setRackSelected] = useState(['01', '02']);
  const [catalogueSelected, setCatalogueSelected] = useState(['a', 'b']);
  const [catalogueFilter, setCatalogueFilter] = useState('ALL');
  const [closetItems, setClosetItems] = useState([]);
  const goToTab = tab => setScreen(tab === 'sets' ? 'sets' : tab === 'catalogue' ? 'catalogue' : 'everyday');
  return <SafeAreaView style={styles.safe}>
    <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
    {screen === 'hello' && <OnboardingScreen name={name} setName={setName} gender={gender} setGender={setGender} onContinue={() => setScreen('occasion')} />}
    {screen === 'occasion' && <OccasionScreen selected={occasion} setSelected={setOccasion} onContinue={() => setScreen(occasion === '04' ? 'everyday' : 'rack')} />}
    {screen === 'rack' && <RackScreen onBack={() => setScreen('occasion')} selected={rackSelected} setSelected={setRackSelected} onContinue={() => setScreen('catalogue')} />}
    {screen === 'catalogue' && <><CatalogueScreen onBack={() => setScreen('rack')} selected={catalogueSelected} setSelected={setCatalogueSelected} filter={catalogueFilter} setFilter={setCatalogueFilter} onContinue={() => setScreen('sets')} /><BottomNav active="catalogue" onPress={goToTab} /></>}
    {screen === 'sets' && <><YourSetsScreen onBack={() => setScreen('catalogue')} onContinue={() => setScreen('everyday')} name={name} occasion={occasion} selectedCount={catalogueSelected.length + closetItems.length} /><BottomNav active="sets" onPress={goToTab} /></>}
    {screen === 'everyday' && <><EverydayLookScreen onBack={() => setScreen('sets')} onContinue={() => setScreen('add')} name={name} /><BottomNav active="look" onPress={goToTab} /></>}
    {screen === 'add' && <AddToClosetScreen onBack={() => setScreen('everyday')} onDone={(itemName, category) => { if (itemName.trim()) setClosetItems(old => [...old, { name: itemName.trim(), category }]); setScreen('sets'); }} onSkip={() => setScreen('sets')} />}
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  screenContent: { flexGrow: 1, paddingTop: 30, paddingBottom: 34, paddingHorizontal: 24 },
  header: { gap: 14 }, headerTitle: { color: C.ink, textAlign: 'center', fontSize: 13, fontWeight: '700', letterSpacing: 2.1 },
  headerRule: { height: 1, backgroundColor: C.blue, width: '100%' }, backHit: { position: 'absolute', left: 0, top: -3, zIndex: 2, paddingVertical: 4, paddingRight: 12 },
  backText: { color: C.blue, fontSize: 9, fontWeight: '700', letterSpacing: 1 },
  breadcrumb: { color: C.blue, fontSize: 12, letterSpacing: 0.25, fontFamily: Platform.select({ ios: 'Courier', android: 'monospace' }) },
  headingXL: { color: C.ink, fontSize: 40, lineHeight: 43.2, fontWeight: '900', letterSpacing: -1.1 },
  headingLarge: { color: C.ink, fontSize: 32, lineHeight: 35.8, fontWeight: '900', letterSpacing: -0.8 },
  underlineHello: { width: 94, height: 4, backgroundColor: C.blue, marginLeft: 74, marginTop: 5, borderRadius: 4, transform: [{ rotate: '-2deg' }] },
  underlineOccasion: { width: 62, height: 4, backgroundColor: C.blue, marginLeft: 186, marginTop: 5, borderRadius: 4, transform: [{ rotate: '-2deg' }] },
  description: { color: C.muted, fontSize: 14, lineHeight: 21 }, fieldLabel: { color: C.ink, fontSize: 11, fontWeight: '600', letterSpacing: 1.2, fontFamily: Platform.select({ ios: 'Courier', android: 'monospace' }) },
  nameInput: { paddingHorizontal: 0, paddingVertical: 8, color: C.ink, fontSize: 24, height: 48 }, inputRule: { height: 2, backgroundColor: C.blue, width: '100%' },
  genderRow: { flexDirection: 'row', gap: 8, marginTop: 12 }, genderChip: { borderWidth: 1, borderColor: C.ink, backgroundColor: C.surface, paddingHorizontal: 10, paddingVertical: 14, minHeight: 43, justifyContent: 'center' },
  genderChipSelected: { backgroundColor: C.blue, borderColor: C.blue }, genderText: { color: C.ink, fontSize: 10, fontWeight: '700', letterSpacing: 0.5 }, genderTextSelected: { color: C.white },
  continueButton: { height: 58, width: '100%', backgroundColor: C.blue, alignItems: 'center', justifyContent: 'center', position: 'relative', }, pressed: { opacity: 0.82 },
  dashedInset: { position: 'absolute', top: 5, left: 5, right: 5, bottom: 5, borderWidth: 1, borderColor: C.white, borderStyle: 'dashed' }, continueText: { color: C.white, fontSize: 14, fontWeight: '700', letterSpacing: 2.2 },
  corner: { position: 'absolute', color: C.ink, fontSize: 10, lineHeight: 12 }, tl: { left: -6, top: -7 }, tr: { right: -6, top: -7 }, bl: { left: -6, bottom: -7 }, br: { right: -6, bottom: -7 },
  optionCard: { height: 86, borderWidth: 1, borderColor: C.ink, backgroundColor: C.surface, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, gap: 16 },
  optionCardSelected: { backgroundColor: C.blue, shadowColor: C.ink, shadowOffset: { width: 5, height: 5 }, shadowOpacity: 1, shadowRadius: 0, elevation: 5 },
  iconBox: { width: 52, height: 52, borderWidth: 1, borderStyle: 'dashed', borderColor: C.ink, alignItems: 'center', justifyContent: 'center' }, iconBoxSelected: { borderColor: C.white }, optionIcon: { color: C.ink, fontSize: 25 },
  optionNumber: { color: C.blue, fontSize: 11, fontFamily: Platform.select({ ios: 'Courier', android: 'monospace' }), marginBottom: 2 }, optionTitle: { color: C.ink, fontSize: 18, fontWeight: '700', letterSpacing: -0.2 }, optionSubtitle: { color: C.mutedLight, fontSize: 12, marginTop: 2, fontFamily: Platform.select({ ios: 'Courier', android: 'monospace' }) },
  privacyNote: { color: C.muted, fontSize: 10, lineHeight: 16.5, textAlign: 'center', letterSpacing: 0.2, marginTop: 20, marginBottom: 18, fontFamily: Platform.select({ ios: 'Courier', android: 'monospace' }) },
  rackCard: { minHeight: 86, borderWidth: 1, borderColor: C.ink, backgroundColor: C.surface, flexDirection: 'row', alignItems: 'center', padding: 13, gap: 13 }, rackCardActive: { backgroundColor: C.blue, borderColor: C.blue },
  rackIcon: { width: 48, height: 48, borderWidth: 1, borderStyle: 'dashed', borderColor: C.ink, alignItems: 'center', justifyContent: 'center' }, rackIconActive: { borderColor: C.white }, rackIconText: { fontSize: 24, color: C.ink }, checkMark: { fontSize: 23, color: C.blue, paddingHorizontal: 4 },
  filterRow: { gap: 8, paddingVertical: 20 }, filterChip: { borderWidth: 1, borderColor: C.ink, paddingHorizontal: 13, paddingVertical: 9, backgroundColor: C.surface }, filterChipActive: { backgroundColor: C.blue, borderColor: C.blue }, filterText: { fontSize: 10, fontWeight: '700', letterSpacing: 1, color: C.ink },
  catalogueGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 18 }, catalogueItem: { width: '47%' }, catalogueSwatch: { height: 150, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.ink, position: 'relative' }, catalogueSwatchSelected: { borderWidth: 3, borderColor: C.blue }, catalogueGarment: { fontSize: 68, color: '#383832' }, catalogueMark: { position: 'absolute', bottom: 9, left: 9, fontSize: 9, color: C.ink, letterSpacing: 1, fontWeight: '700' }, catalogueName: { color: C.ink, fontSize: 13, fontWeight: '700', marginTop: 8 }, catalogueCategory: { color: C.muted, fontSize: 9, letterSpacing: 1.1, marginTop: 3 },
  setPreview: { backgroundColor: C.surface, borderWidth: 1, borderColor: C.ink, padding: 17, marginTop: 24 }, setEyebrow: { color: C.blue, fontSize: 9, letterSpacing: 1.4, fontWeight: '700' }, setTitle: { color: C.ink, fontSize: 24, fontWeight: '800', marginTop: 10 }, setPieces: { flexDirection: 'row', gap: 9, marginTop: 18 }, setPiece: { flex: 1, height: 112, alignItems: 'center', justifyContent: 'center' }, setPieceIcon: { color: C.ink, fontSize: 37 }, setPieceLabel: { color: C.ink, fontSize: 8, fontWeight: '700', letterSpacing: 1, marginTop: 5 }, setFooter: { borderTopWidth: 1, borderTopColor: C.line, paddingTop: 12, marginTop: 16, flexDirection: 'row', justifyContent: 'space-between' }, setFooterText: { color: C.muted, fontSize: 8, letterSpacing: 0.7 },
  infoStrip: { borderLeftWidth: 3, borderLeftColor: C.blue, paddingLeft: 13, marginTop: 22, marginBottom: 4, gap: 5 }, infoStripTitle: { color: C.blue, fontSize: 9, letterSpacing: 1.3, fontWeight: '700' },
  vibeList: { gap: 10, marginTop: 14 }, vibeOption: { borderWidth: 1, borderColor: C.ink, backgroundColor: C.surface, padding: 17, flexDirection: 'row', justifyContent: 'space-between' }, vibeOptionActive: { backgroundColor: C.blue, borderColor: C.blue }, vibeText: { color: C.ink, fontSize: 12, fontWeight: '700', letterSpacing: 1.2 }, vibeCheck: { color: C.blue, fontSize: 16 },
  lookNote: { backgroundColor: C.surface, borderWidth: 1, borderColor: C.line, padding: 16, marginTop: 24, marginBottom: 8, gap: 8 }, lookNoteTitle: { color: C.ink, fontSize: 18, fontWeight: '700', textTransform: 'capitalize' },
  uploadBox: { minHeight: 160, borderWidth: 1, borderStyle: 'dashed', borderColor: C.blue, backgroundColor: C.surface, alignItems: 'center', justifyContent: 'center', marginTop: 24, padding: 18 }, uploadPlus: { color: C.blue, fontSize: 35 }, uploadTitle: { color: C.ink, fontSize: 12, fontWeight: '700', letterSpacing: 1.5, marginTop: 6 }, uploadCaption: { color: C.muted, fontSize: 11, marginTop: 5 }, uploadDash: { width: 40, height: 3, backgroundColor: C.blue, marginTop: 14 },
  closetInput: { color: C.ink, fontSize: 18, paddingVertical: 12 }, categoryRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12, marginBottom: 18 }, categoryChip: { borderWidth: 1, borderColor: C.ink, paddingHorizontal: 11, paddingVertical: 10, backgroundColor: C.surface }, categoryChipActive: { backgroundColor: C.blue, borderColor: C.blue }, categoryChipText: { color: C.ink, fontSize: 9, fontWeight: '700', letterSpacing: 0.8 },
  skipButton: { alignSelf: 'center', padding: 16 }, skipText: { color: C.muted, fontSize: 10, letterSpacing: 1.4, fontWeight: '700' }, bottomNav: { height: 62, borderTopWidth: 1, borderTopColor: C.line, backgroundColor: C.bg, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' }, navItem: { alignItems: 'center', justifyContent: 'center', flex: 1, gap: 2 }, navIcon: { color: C.ink, fontSize: 17 }, navLabel: { color: C.muted, fontSize: 8, letterSpacing: 1.2, fontWeight: '700' },
});
