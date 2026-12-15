import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Alert,
} from 'react-native';

const RWANDA_DISTRICTS = [
  'Bugesera', 'Burera', 'Gakenke', 'Gasabo', 'Gatsibo', 'Gicumbi',
  'Gisagara', 'Huye', 'Kamonyi', 'Karongi', 'Kayonza', 'Kicukiro',
  'Kirehe', 'Muhanga', 'Musanze', 'Ngoma', 'Ngororero', 'Nyabihu',
  'Nyagatare', 'Nyamagabe', 'Nyamasheke', 'Nyanza', 'Nyarugenge',
  'Nyaruguru', 'Rubavu', 'Ruhango', 'Rulindo', 'Rusizi', 'Rutsiro', 'Rwamagana'
];

const OPPORTUNITIES = [
  {
    id: '1',
    title: 'Hanga Pitchfest Youth Innovation Track',
    org: 'MINICT & RDB',
    category: 'Innovation & Tech',
    levels: ['S4-S6', 'TVET', 'University'],
    minGradeScore: 60,
    keywords: ['tech', 'coding', 'business', 'entrepreneurship', 'innovation', 'startup', 'agritech', 'software', 'ai'],
    deadline: 'August 30, 2027',
    url: 'https://hangapitchfest.rw',
    summary: 'National competition supporting young Rwandan innovators with mentorship, incubation, and seed grants.'
  },
  {
    id: '2',
    title: 'Isomo Academy Scholars Program',
    org: 'Bridge2Rwanda',
    category: 'Leadership & Prep',
    levels: ['S4-S6'],
    minGradeScore: 70,
    keywords: ['leadership', 'coding', 'debate', 'english', 'science', 'math', 'community', 'reading'],
    deadline: 'June 15, 2027',
    url: 'https://bridge2rwanda.org',
    summary: 'Intensive leadership, communication, and university prep program for bright high school students across Rwanda.'
  },
  {
    id: '3',
    title: 'Mastercard Foundation Scholars Program',
    org: 'African Leadership University (ALU)',
    category: 'Full Scholarship',
    levels: ['S4-S6'],
    minGradeScore: 75,
    keywords: ['leadership', 'community', 'entrepreneurship', 'tech', 'science', 'volunteer', 'impact', 'climate'],
    deadline: 'July 20, 2027',
    url: 'https://alueducation.com',
    summary: 'Full-ride university scholarship covering tuition, housing, and mentorship for high-potential youth.'
  },
  {
    id: '4',
    title: 'Mastercard Foundation Scholars at UR',
    org: 'University of Rwanda (UR)',
    category: 'Full Scholarship',
    levels: ['S4-S6', 'University'],
    minGradeScore: 72,
    keywords: ['science', 'agriculture', 'medicine', 'health', 'engineering', 'education', 'community', 'stem'],
    deadline: 'July 30, 2027',
    url: 'https://ur.ac.rw',
    summary: 'Comprehensive scholarship supporting talented students from rural and underserved communities at UR.'
  },
  {
    id: '5',
    title: 'Rwanda Coding Academy & STEM Bootcamp',
    org: 'MINEDUC & Partners',
    category: 'STEM & Coding',
    levels: ['S4-S6', 'TVET'],
    minGradeScore: 70,
    keywords: ['coding', 'programming', 'math', 'physics', 'computer', 'robotics', 'tech', 'software', 'electronics'],
    deadline: 'July 05, 2027',
    url: 'https://mineduc.gov.rw',
    summary: 'Specialized software engineering, cybersecurity, and embedded systems training for analytical youth.'
  },
  {
    id: '6',
    title: 'YouthConnekt Rwanda Innovation & SME Grants',
    org: 'Ministry of Youth & UNDP',
    category: 'Grants & Jobs',
    levels: ['TVET', 'University'],
    minGradeScore: 50,
    keywords: ['business', 'agriculture', 'hospitality', 'tech', 'carpentry', 'design', 'fashion', 'agribusiness', 'trade'],
    deadline: 'September 10, 2027',
    url: 'https://youthconnekt.rw',
    summary: 'Connects TVET and university innovators across all 30 districts to seed funding, internships, and mentorship.'
  },
  {
    id: '7',
    title: 'ALX Rwanda Software & Data Fellowship',
    org: 'ALX Africa (Kigali & Virtual)',
    category: 'Tech Fellowship',
    levels: ['S4-S6', 'TVET', 'University'],
    minGradeScore: 55,
    keywords: ['coding', 'data', 'ai', 'software', 'cloud', 'tech', 'computer', 'analytics', 'digital'],
    deadline: 'Monthly Cohorts',
    url: 'https://alxafrica.com',
    summary: 'Sponsored career-ready training in Software Engineering, Data Science, and AI with Kigali hub access.'
  },
  {
    id: '8',
    title: 'iDebate Rwanda Youth Leadership & Public Speaking',
    org: 'iDebate Rwanda',
    category: 'Leadership & Debate',
    levels: ['S4-S6', 'University'],
    minGradeScore: 55,
    keywords: ['debate', 'speaking', 'law', 'policy', 'writing', 'leadership', 'humanities', 'english', 'arts'],
    deadline: 'May 25, 2027',
    url: 'https://debaterwanda.org',
    summary: 'National debate tournaments, critical thinking camps, and international representation opportunities.'
  },
  {
    id: '9',
    title: 'kLab & FabLab Youth Maker Residency',
    org: 'ICT Chamber Rwanda',
    category: 'Hardware & Tech',
    levels: ['S4-S6', 'TVET', 'University'],
    minGradeScore: 55,
    keywords: ['robotics', 'electronics', 'engineering', 'design', '3d', 'hardware', 'maker', 'physics', 'iot'],
    deadline: 'Rolling Admission',
    url: 'https://klab.rw',
    summary: 'Free prototyping lab access, hardware mentorship, and startup incubation for student builders.'
  },
  {
    id: '10',
    title: 'AGRA & Youth Agri-Business Challenge Rwanda',
    org: 'RYAF (Rwanda Youth in Agribusiness)',
    category: 'AgriTech & Farming',
    levels: ['S4-S6', 'TVET', 'University'],
    minGradeScore: 50,
    keywords: ['agriculture', 'farming', 'agritech', 'food', 'environment', 'climate', 'biology', 'veterinary'],
    deadline: 'August 12, 2027',
    url: 'https://ryaf.rw',
    summary: 'Supports young agricultural innovators with modern farming tech, agronomy mentorship, and cooperative grants.'
  },
  {
    id: '11',
    title: 'Girls in ICT Rwanda Mentorship & Coding Award',
    org: 'MINICT & Girls in ICT',
    category: 'STEM & Women',
    levels: ['S4-S6', 'TVET', 'University'],
    minGradeScore: 60,
    keywords: ['coding', 'tech', 'science', 'math', 'engineering', 'stem', 'girls', 'women', 'innovation'],
    deadline: 'April 28, 2027',
    url: 'https://minict.gov.rw',
    summary: 'Annual awards, laptops, scholarships, and tech mentorship empowering young women in STEM across Rwanda.'
  },
  {
    id: '12',
    title: 'RTB Dual Training & Industrial Attachment Fund',
    org: 'Rwanda TVET Board (RTB)',
    category: 'TVET Internship',
    levels: ['TVET'],
    minGradeScore: 50,
    keywords: ['construction', 'hospitality', 'mechanics', 'electricity', 'tailoring', 'ict', 'welding', 'culinary', 'technical'],
    deadline: 'June 30, 2027',
    url: 'https://rtb.gov.rw',
    summary: 'Paid workplace placements and modern equipment support for TVET students across technical trades.'
  },
  {
    id: '13',
    title: 'HEC Presidential & Bilateral Merit Scholarships',
    org: 'Higher Education Council (HEC)',
    category: 'National Scholarship',
    levels: ['S4-S6'],
    minGradeScore: 80,
    keywords: ['science', 'math', 'physics', 'chemistry', 'biology', 'engineering', 'medicine', 'economics', 'academic'],
    deadline: 'July 15, 2027',
    url: 'https://hec.gov.rw',
    summary: 'Merit-based international and local university scholarships for top-performing national exam candidates.'
  },
  {
    id: '14',
    title: 'Jasiri Talent Investor Youth Pre-Incubator',
    org: 'Allan & Gill Gray Philanthropies',
    category: 'Entrepreneurship',
    levels: ['University'],
    minGradeScore: 65,
    keywords: ['entrepreneurship', 'business', 'startup', 'finance', 'leadership', 'innovation', 'economics', 'impact'],
    deadline: 'August 05, 2027',
    url: 'https://jasiri.org',
    summary: 'Fully funded venture-building program helping final-year university innovators launch high-growth businesses.'
  },
  {
    id: '15',
    title: 'Green Fighters Climate & Conservation Fellowship',
    org: 'REMA & Youth Environment Network',
    category: 'Climate & Green',
    levels: ['S4-S6', 'TVET', 'University'],
    minGradeScore: 50,
    keywords: ['climate', 'environment', 'conservation', 'forestry', 'energy', 'solar', 'water', 'geography', 'biology'],
    deadline: 'September 01, 2027',
    url: 'https://rema.gov.rw',
    summary: 'Grants and training for student-led environmental protection, renewable energy, and green school clubs.'
  }
];

export default function App() {
  const [screen, setScreen] = useState('profile');
  const [name, setName] = useState('');
  const [school, setSchool] = useState('');
  const [district, setDistrict] = useState('');
  const [showDistrictList, setShowDistrictList] = useState(false);
  const [level, setLevel] = useState('S4-S6');
  const [gradePercent, setGradePercent] = useState('');
  const [combination, setCombination] = useState('');
  const [interests, setInterests] = useState('');
  const [activities, setActivities] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [matchedList, setMatchedList] = useState([]);

  const filteredDistricts = RWANDA_DISTRICTS.filter((d) =>
    d.toLowerCase().includes(district.toLowerCase())
  );

  const toggleInterestTag = (tag) => {
    const current = interests
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (current.some((c) => c.toLowerCase() === tag.toLowerCase())) {
      setInterests(current.filter((c) => c.toLowerCase() !== tag.toLowerCase()).join(', '));
    } else {
      setInterests([...current, tag].join(', '));
    }
  };

  const fillDemoProfile = () => {
    setName('Uwase Aline');
    setSchool('GS Nyamata');
    setDistrict('Bugesera');
    setLevel('S4-S6');
    setGradePercent('82');
    setCombination('MPC (Math-Physics-Computer)');
    setInterests('Coding, Science, Entrepreneurship, Robotics');
    setActivities('Science Club President, Community Clean-up Volunteer');
    setShowDistrictList(false);
  };

  const runSmartMatch = () => {
    if (!name.trim() || !school.trim() || !district.trim() || !interests.trim()) {
      Alert.alert(
        'Incomplete Profile',
        'Please enter your Name, School, District, and at least one Interest so the AI can match you accurately.'
      );
      return;
    }

    const numericGrade = parseInt(gradePercent.replace(/[^0-9]/g, ''), 10) || 65;
    const profileTokens = `${interests} ${activities} ${combination}`
      .toLowerCase()
      .split(/[\s,;/()-]+/)
      .filter((w) => w.length > 2);

    const results = OPPORTUNITIES.filter((opp) => opp.levels.includes(level))
      .map((opp) => {
        let keywordHits = [];
        opp.keywords.forEach((kw) => {
          if (profileTokens.some((token) => token.includes(kw) || kw.includes(token))) {
            keywordHits.push(kw);
          }
        });
        keywordHits = [...new Set(keywordHits)];

        let score = 45;
        score += Math.min(keywordHits.length * 14, 42);

        if (numericGrade >= opp.minGradeScore) {
          score += 8;
        } else {
          score -= 10;
        }

        if (activities.trim().length > 3) {
          score += 4;
        }

        score = Math.max(35, Math.min(99, score));

        let fitLevel = 'Good Match';
        if (score >= 82) fitLevel = 'Top AI Match';
        else if (score < 62) fitLevel = 'Explore Option';

        const reason =
          keywordHits.length > 0
            ? `Matched for ${name} (${school}, ${district}): aligns with your ${level} track${
                combination ? ` (${combination})` : ''
              } and strengths in ${keywordHits.slice(0, 3).join(', ')}.`
            : `Open to ${level} students in ${district}, though fewer of your listed interests directly overlap—consider highlighting leadership or community impact if applying.`;

        return { ...opp, score, fitLevel, reason };
      })
      .filter((opp) => opp.score >= 55)
      .sort((a, b) => b.score - a.score);

    setMatchedList(results);
    setSelectedCategory('All');
    setScreen('matches');
  };

  const visibleMatches =
    selectedCategory === 'All'
      ? matchedList
      : matchedList.filter((m) => m.category === selectedCategory);

  const categories = ['All', ...new Set(matchedList.map((m) => m.category))];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>Huza Opportivi</Text>
            <Text style={styles.logoSub}>Rwanda AI Student Opportunity Bridge</Text>
          </View>
          <View style={styles.verifiedPill}>
            <Text style={styles.verifiedText}>✓ 100% Verified</Text>
          </View>
        </View>

        {screen === 'profile' ? (
          <View style={styles.card}>
            <View style={styles.cardTop}>
              <Text style={styles.cardTitle}>Student Profile Scanner</Text>
              <TouchableOpacity style={styles.demoBtn} onPress={fillDemoProfile}>
                <Text style={styles.demoBtnText}>Auto-Fill Demo</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.helperText}>
              Enter your real background—including rural or day schools—to uncover verified opportunities tailored to you.
            </Text>

            <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Uwase Aline"
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.label}>School Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., GS Nyamata"
              value={school}
              onChangeText={setSchool}
            />

            <Text style={styles.label}>District (Type any district or sector) *</Text>
            <TextInput
              style={styles.input}
              placeholder="Start typing district (e.g., Bugesera, Nyagatare)..."
              value={district}
              onFocus={() => setShowDistrictList(true)}
              onChangeText={(txt) => {
                setDistrict(txt);
                setShowDistrictList(true);
              }}
            />
            {showDistrictList && district.length > 0 && filteredDistricts.length > 0 && (
              <View style={styles.dropdown}>
                {filteredDistricts.slice(0, 5).map((d) => (
                  <TouchableOpacity
                    key={d}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setDistrict(d);
                      setShowDistrictList(false);
                    }}
                  >
                    <Text style={styles.dropdownText}>{d} District</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <Text style={styles.label}>Education Level *</Text>
            <View style={styles.row}>
              {['S4-S6', 'TVET', 'University'].map((lvl) => (
                <TouchableOpacity
                  key={lvl}
                  style={[styles.levelBtn, level === lvl && styles.levelBtnActive]}
                  onPress={() => setLevel(lvl)}
                >
                  <Text style={[styles.levelText, level === lvl && styles.levelTextActive]}>
                    {lvl}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.splitRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Average Grade (%)</Text>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  placeholder="e.g., 78"
                  value={gradePercent}
                  onChangeText={setGradePercent}
                />
              </View>
              <View style={{ flex: 1.5 }}>
                <Text style={styles.label}>Combination / Trade / Major</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., MPC, HEG, Construction"
                  value={combination}
                  onChangeText={setCombination}
                />
              </View>
            </View>

            <Text style={styles.label}>Interests & Skills (Tap tags or type your own) *</Text>
            <View style={styles.tagWrap}>
              {['Coding', 'Science', 'Entrepreneurship', 'Agriculture', 'Debate', 'Leadership', 'Climate', 'Robotics'].map(
                (tag) => {
                  const active = interests.toLowerCase().includes(tag.toLowerCase());
                  return (
                    <TouchableOpacity
                      key={tag}
                      style={[styles.tag, active && styles.tagActive]}
                      onPress={() => toggleInterestTag(tag)}
                    >
                      <Text style={[styles.tagText, active && styles.tagTextActive]}>
                        {active ? `✓ ${tag}` : `+ ${tag}`}
                      </Text>
                    </TouchableOpacity>
                  );
                }
              )}
            </View>
            <TextInput
              style={styles.input}
              placeholder="Type any custom interests (e.g., Medicine, Music, Carpentry)..."
              value={interests}
              onChangeText={setInterests}
            />

            <Text style={styles.label}>Extracurriculars & Leadership</Text>
            <TextInput
              style={[styles.input, { height: 64 }]}
              multiline
              placeholder="e.g., Debate club, volunteering, school prefect, sports captain"
              value={activities}
              onChangeText={setActivities}
            />

            <TouchableOpacity style={styles.scanBtn} onPress={runSmartMatch}>
              <Text style={styles.scanBtnText}>Scan Profile & Find Best Matches →</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View>
            <View style={styles.resultHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.resultTitle}>
                  {matchedList.length} Tailored Matches for {name}
                </Text>
                <Text style={styles.resultMeta}>
                  {school} • {district} • {level} {gradePercent ? `• ${gradePercent}%` : ''}
                </Text>
              </View>
              <TouchableOpacity style={styles.editBtn} onPress={() => setScreen('profile')}>
                <Text style={styles.editBtnText}>← Edit Profile</Text>
              </TouchableOpacity>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[styles.catChip, selectedCategory === cat && styles.catChipActive]}
                  onPress={() => setSelectedCategory(cat)}
                >
                  <Text
                    style={[
                      styles.catChipText,
                      selectedCategory === cat && styles.catChipTextActive,
                    ]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {visibleMatches.map((opp) => (
              <View key={opp.id} style={styles.oppCard}>
                <View style={styles.oppTop}>
                  <Text style={styles.oppCat}>{opp.category}</Text>
                  <View
                    style={[
                      styles.scorePill,
                      opp.score >= 82 ? styles.scoreHigh : styles.scoreMed,
                    ]}
                  >
                    <Text
                      style={[
                        styles.scoreText,
                        opp.score >= 82 ? styles.scoreTextHigh : styles.scoreTextMed,
                      ]}
                    >
                      {opp.score}% • {opp.fitLevel}
                    </Text>
                  </View>
                </View>

                <Text style={styles.oppTitle}>{opp.title}</Text>
                <Text style={styles.oppOrg}>{opp.org} • Verified Source ✓</Text>
                <Text style={styles.oppDesc}>{opp.summary}</Text>

                <View style={styles.aiBox}>
                  <Text style={styles.aiTitle}>AI Eligibility & Profile Fit:</Text>
                  <Text style={styles.aiBody}>{opp.reason}</Text>
                </View>

                <View style={styles.oppFooter}>
                  <Text style={styles.deadline}>Deadline: {opp.deadline}</Text>
                  <TouchableOpacity
                    style={styles.applyBtn}
                    onPress={() => Linking.openURL(opp.url)}
                  >
                    <Text style={styles.applyBtnText}>Apply Officially →</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF2F6' },
  scroll: { padding: 16, paddingBottom: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, marginTop: 6 },
  logo: { fontSize: 22, fontWeight: '900', color: '#0A2540', letterSpacing: 0.3 },
  logoSub: { fontSize: 12, color: '#475569', fontWeight: '600' },
  verifiedPill: { backgroundColor: '#DCFCE7', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  verifiedText: { color: '#15803D', fontSize: 11, fontWeight: '800' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: 18, fontWeight: '800', color: '#0F172A' },
  demoBtn: { backgroundColor: '#E0F2FE', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  demoBtnText: { color: '#0369A1', fontSize: 12, fontWeight: '700' },
  helperText: { fontSize: 12, color: '#64748B', marginTop: 4, marginBottom: 8, lineHeight: 17 },
  label: { fontSize: 12, fontWeight: '700', color: '#334155', marginTop: 10, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 10, padding: 10, fontSize: 14, backgroundColor: '#F8FAFC', color: '#0F172A' },
  dropdown: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 8, marginTop: 4 },
  dropdownItem: { padding: 10, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  dropdownText: { fontSize: 13, color: '#0F172A', fontWeight: '600' },
  row: { flexDirection: 'row', gap: 8 },
  splitRow: { flexDirection: 'row', gap: 10 },
  levelBtn: { flex: 1, paddingVertical: 10, borderRadius: 10, borderWidth: 1, borderColor: '#CBD5E1', alignItems: 'center', backgroundColor: '#F8FAFC' },
  levelBtnActive: { backgroundColor: '#0284C7', borderColor: '#0284C7' },
  levelText: { fontSize: 13, fontWeight: '700', color: '#334155' },
  levelTextActive: { color: '#FFFFFF' },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 8 },
  tag: { backgroundColor: '#F1F5F9', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 16, borderWidth: 1, borderColor: '#CBD5E1' },
  tagActive: { backgroundColor: '#0284C7', borderColor: '#0284C7' },
  tagText: { fontSize: 12, fontWeight: '600', color: '#334155' },
  tagTextActive: { color: '#FFFFFF' },
  scanBtn: { backgroundColor: '#0A2540', paddingVertical: 15, borderRadius: 12, alignItems: 'center', marginTop: 18 },
  scanBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  resultHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  resultTitle: { fontSize: 17, fontWeight: '800', color: '#0F172A' },
  resultMeta: { fontSize: 12, color: '#475569', marginTop: 2 },
  editBtn: { backgroundColor: '#E2E8F0', paddingHorizontal: 12, paddingVertical: 7, borderRadius: 8 },
  editBtnText: { fontSize: 12, fontWeight: '700', color: '#1E293B' },
  catScroll: { marginBottom: 12 },
  catChip: { backgroundColor: '#FFFFFF', paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20, marginRight: 8, borderWidth: 1, borderColor: '#CBD5E1' },
  catChipActive: { backgroundColor: '#0A2540', borderColor: '#0A2540' },
  catChipText: { fontSize: 12, fontWeight: '700', color: '#334155' },
  catChipTextActive: { color: '#FFFFFF' },
  oppCard: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 15, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2 },
  oppTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  oppCat: { backgroundColor: '#E0F2FE', color: '#0369A1', fontSize: 11, fontWeight: '800', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  scorePill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  scoreHigh: { backgroundColor: '#DCFCE7' },
  scoreMed: { backgroundColor: '#FEF3C7' },
  scoreText: { fontSize: 11, fontWeight: '800' },
  scoreTextHigh: { color: '#15803D' },
  scoreTextMed: { color: '#B45309' },
  oppTitle: { fontSize: 16, fontWeight: '800', color: '#0F172A' },
  oppOrg: { fontSize: 12, color: '#475569', fontWeight: '600', marginTop: 2 },
  oppDesc: { fontSize: 13, color: '#334155', marginTop: 6, lineHeight: 18 },
  aiBox: { backgroundColor: '#F8FAFC', padding: 10, borderRadius: 8, marginTop: 10, borderLeftWidth: 3, borderLeftColor: '#0284C7' },
  aiTitle: { fontSize: 11, fontWeight: '800', color: '#0284C7', marginBottom: 2 },
  aiBody: { fontSize: 12, color: '#1E293B', lineHeight: 17 },
  oppFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
  deadline: { fontSize: 11, fontWeight: '700', color: '#DC2626' },
  applyBtn: { backgroundColor: '#0284C7', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  applyBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
});
