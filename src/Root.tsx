import React from "react";
import {Composition, Still} from "remotion";
import {HowRagWorks, TOTAL} from "./HowRagWorks";
import {RagStory, STORY_TOTAL} from "./RagStory";
import {MidnightDeploy, MD_TOTAL} from "./MidnightDeploy";
import {LastBlade, LB_TOTAL} from "./LastBlade";
import {PixelScriptPromo, PROMO_TOTAL} from "./Promo";
import {withWatermark} from "./Watermark";
import {BookBytes01, A1_TOTAL} from "./books/Atomic01";
import {EkPannaIcon, BOOK_HIGHLIGHTS, ONE_PAGE_ICONS, OnePageBytesIcon, OnePageBytesIconAmber, OnePageBytesBanner} from "./books/Brand";
import {Screenplay} from "./screenplay/Screenplay";
import {totalFrames, type ScreenplayProps} from "./screenplay/types";
import {DEMO_SCREENPLAY} from "./screenplay/demo";
import {DESIGNS, Terminal, TERM_THEMES} from "./designs/DebugDiaries";
import {Neon, ACCENTS} from "./designs/NeonTerminal";
import {DebugDiariesEntry, DD_TOTAL, ENTRY_001, ENTRY_002} from "./debugdiaries/Entry";
import {AVATARS} from "./debugdiaries/Avatar";
import {DebugDiaries002, E2_TOTAL} from "./debugdiaries/Entry002";
import {DebugDiaries003, E3_TOTAL} from "./debugdiaries/Entry003";
import {DebugDiaries004, E4_TOTAL} from "./debugdiaries/Entry004";
import {DebugDiaries005, E5_TOTAL} from "./debugdiaries/Entry005";
import {DebugDiaries006, E6_TOTAL} from "./debugdiaries/Entry006";
import {DebugDiaries007, E7_TOTAL} from "./debugdiaries/Entry007";
import {DebugDiaries008, E8_TOTAL} from "./debugdiaries/Entry008";
import {Origins01, O1_TOTAL} from "./debugdiaries/Origins01";
import {Origins02, O2_TOTAL} from "./debugdiaries/Origins02";
import {Origins03, O3_TOTAL} from "./debugdiaries/Origins03";
import {Origins04, O4_TOTAL} from "./debugdiaries/Origins04";
import {Origins05, O5_TOTAL} from "./debugdiaries/Origins05";
import {Origins06, O6_TOTAL} from "./debugdiaries/Origins06";
import {Origins07, O7_TOTAL} from "./debugdiaries/Origins07";
import {Origins08, O8_TOTAL} from "./debugdiaries/Origins08";
import {Origins09, O9_TOTAL} from "./debugdiaries/Origins09";
import {Inside01, I1_TOTAL} from "./debugdiaries/Inside01";
import {Inside02, I2_TOTAL} from "./debugdiaries/Inside02";
import {DebugDiaries009, E9_TOTAL} from "./debugdiaries/Entry009";
import {DebugDiaries010, E10_TOTAL} from "./debugdiaries/Entry010";
import {DebugDiaries011, E11_TOTAL} from "./debugdiaries/Entry011";
import {DebugDiaries012, E12_TOTAL} from "./debugdiaries/Entry012";
import {DebugDiaries013, E13_TOTAL} from "./debugdiaries/Entry013";
import {DebugDiaries014, E14_TOTAL} from "./debugdiaries/Entry014";
import {DebugDiaries015, E15_TOTAL} from "./debugdiaries/Entry015";
import {DebugDiaries016, E16_TOTAL} from "./debugdiaries/Entry016";
import {Showcase, SHOWCASE_TOTAL, LeakTest} from "./debugdiaries/Showcase";
import {DebugDiaries017, E17_TOTAL} from "./debugdiaries/Entry017";
import {DebugDiaries018, E18_TOTAL} from "./debugdiaries/Entry018";
import {DebugDiaries019, E19_TOTAL} from "./debugdiaries/Entry019";
import {DebugDiaries023, E23_TOTAL} from "./debugdiaries/Entry023";
import {DebugDiaries028, E28_TOTAL} from "./debugdiaries/Entry028";
import {DebugDiaries033, E33_TOTAL} from "./debugdiaries/Entry033";
import {DebugDiaries040, E40_TOTAL} from "./debugdiaries/Entry040";
import {DebugDiaries045, E45_TOTAL} from "./debugdiaries/Entry045";
import {SystemUnlocked01, SYS01_TOTAL} from "./debugdiaries/System01";
import {SystemUnlocked01Comic, SYSC01_TOTAL} from "./debugdiaries/SystemComic01";
import {Iam01, IAM01_TOTAL} from "./debugdiaries/Iam01";
import {Iam02, IAM02_TOTAL} from "./debugdiaries/Iam02";
import {Banner, Highlight, HIGHLIGHTS} from "./debugdiaries/Brand";

// Episode styles get the Free-plan watermark when rendered with {"watermark": true}.
const HowRagWorksW = withWatermark(HowRagWorks);
const RagStoryW = withWatermark(RagStory);
const MidnightDeployW = withWatermark(MidnightDeploy);
const LastBladeW = withWatermark(LastBlade);
const ScreenplayW = withWatermark(Screenplay);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Screenplay"
      component={ScreenplayW}
      durationInFrames={totalFrames(DEMO_SCREENPLAY)}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{screenplay: DEMO_SCREENPLAY, channelName: "PixelScript", handle: "@pixelscript", episodeNumber: 1, music: 0, watermark: false} as ScreenplayProps}
      calculateMetadata={({props}) => ({durationInFrames: totalFrames((props as ScreenplayProps).screenplay)})}
    />
    <Composition id="HowRagWorks" component={HowRagWorksW} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="RagStory" component={RagStoryW} durationInFrames={STORY_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="MidnightDeploy" component={MidnightDeployW} durationInFrames={MD_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="LastBlade" component={LastBladeW} durationInFrames={LB_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="PixelScriptPromo" component={PixelScriptPromo} durationInFrames={PROMO_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="DebugDiaries" component={DebugDiariesEntry} durationInFrames={DD_TOTAL} fps={30} width={1080} height={1920} defaultProps={ENTRY_001} />
    <Composition id="DebugDiaries002" component={DebugDiaries002} durationInFrames={E2_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries003" component={DebugDiaries003} durationInFrames={E3_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries004" component={DebugDiaries004} durationInFrames={E4_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries005" component={DebugDiaries005} durationInFrames={E5_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries006" component={DebugDiaries006} durationInFrames={E6_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries007" component={DebugDiaries007} durationInFrames={E7_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries008" component={DebugDiaries008} durationInFrames={E8_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Origins01" component={Origins01} durationInFrames={O1_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Origins02" component={Origins02} durationInFrames={O2_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Origins03" component={Origins03} durationInFrames={O3_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Origins04" component={Origins04} durationInFrames={O4_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Origins05" component={Origins05} durationInFrames={O5_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Origins06" component={Origins06} durationInFrames={O6_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Origins07" component={Origins07} durationInFrames={O7_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Origins08" component={Origins08} durationInFrames={O8_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Origins09" component={Origins09} durationInFrames={O9_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Inside01" component={Inside01} durationInFrames={I1_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Inside02" component={Inside02} durationInFrames={I2_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries009" component={DebugDiaries009} durationInFrames={E9_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries010" component={DebugDiaries010} durationInFrames={E10_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries011" component={DebugDiaries011} durationInFrames={E11_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries012" component={DebugDiaries012} durationInFrames={E12_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries013" component={DebugDiaries013} durationInFrames={E13_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries014" component={DebugDiaries014} durationInFrames={E14_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries015" component={DebugDiaries015} durationInFrames={E15_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries016" component={DebugDiaries016} durationInFrames={E16_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries017" component={DebugDiaries017} durationInFrames={E17_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries018" component={DebugDiaries018} durationInFrames={E18_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries019" component={DebugDiaries019} durationInFrames={E19_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries023" component={DebugDiaries023} durationInFrames={E23_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries028" component={DebugDiaries028} durationInFrames={E28_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries033" component={DebugDiaries033} durationInFrames={E33_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries040" component={DebugDiaries040} durationInFrames={E40_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries045" component={DebugDiaries045} durationInFrames={E45_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="SystemUnlocked01" component={SystemUnlocked01} durationInFrames={SYS01_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="SystemUnlocked01Comic" component={SystemUnlocked01Comic} durationInFrames={SYSC01_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DebugDiaries018-FX" component={DebugDiaries018} defaultProps={{shaders: true}} durationInFrames={E18_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="AccessGranted01" component={Iam01} durationInFrames={IAM01_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="AccessGranted02" component={Iam02} durationInFrames={IAM02_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="DD-Showcase" component={Showcase} durationInFrames={SHOWCASE_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="BookBytes01" component={BookBytes01} durationInFrames={A1_TOTAL} fps={30} width={1080} height={1920} />
    {Object.entries(ONE_PAGE_ICONS).map(([k, C]) => <Still key={k} id={`OnePage-Icon-${k}`} component={C} width={1080} height={1080} />)}
    <Still id="OnePageBytes-Icon" component={() => <OnePageBytesIcon />} width={1080} height={1080} />
    <Still id="OnePageBytes-Icon-Amber" component={OnePageBytesIconAmber} width={1080} height={1080} />
    <Still id="OnePageBytes-Banner" component={OnePageBytesBanner} width={2560} height={1440} />
    <Still id="EkPanna-Icon" component={EkPannaIcon} width={1080} height={1080} />
    {Object.entries(BOOK_HIGHLIGHTS).map(([k, C]) => <Still key={k} id={`EkPanna-HL-${k}`} component={C} width={1080} height={1920} />)}
    <Composition id="DD-LeakTest" component={LeakTest} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Still id="DD-Banner" component={Banner} width={2560} height={1440} />
    {HIGHLIGHTS.map((k) => <Still key={k} id={`DD-Highlight-${k}`} component={() => <Highlight kind={k} />} width={1080} height={1920} />)}
    {Object.entries(AVATARS).map(([name, A]) => <Still key={name} id={`DD-Avatar-${name}`} component={A} width={1080} height={1080} />)}
    {/* Debug Diaries channel design options (stills) */}
    {Object.entries(DESIGNS).flatMap(([name, C]) =>
      (["hook", "explain", "end"] as const).map((beat) => <Still key={`${name}-${beat}`} id={`DD-${name}-${beat}`} component={() => <C beat={beat} />} width={1080} height={1920} />),
    )}
    {Object.keys(TERM_THEMES).flatMap((theme) =>
      (["hook", "explain", "end"] as const).map((beat) => <Still key={`T-${theme}-${beat}`} id={`DD-Term-${theme}-${beat}`} component={() => <Terminal beat={beat} theme={theme} />} width={1080} height={1920} />),
    )}
    {Object.keys(ACCENTS).flatMap((accent) =>
      (["hook", "explain", "end"] as const).map((beat) => <Still key={`N-${accent}-${beat}`} id={`DD-Neon-${accent}-${beat}`} component={() => <Neon beat={beat} accent={accent} />} width={1080} height={1920} />),
    )}
  </>
);
