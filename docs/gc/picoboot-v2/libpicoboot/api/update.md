---

# DO NOT EDIT!
# Automatically generated via doxygen2docusaurus by Doxygen.

title: Update
slug: /gc/picoboot-v2/libpicoboot/api/update
custom_edit_url: null
toc_max_heading_level: 4
keywords:
  - doxygen
  - reference
  - group

---

<div className="doxyPage">

# Update

<p>Write a new firmware + boot payload from a release UF2. <a href="#details">More...</a></p>

## Classes Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">struct</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/picoboot-update-image-t">picoboot_update_image_t</a></td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>A release UF2 split into the firmware and the payload. <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-update-image-t#details">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

</table>

## Typedefs Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">typedef</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top">void(*) <a href="#ga206684c373eba32a16008545ae533783">picoboot_update_progress_t</a>(picoboot_update_stage_t stage, u32 done, u32 total, void *user)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Progress callback of <a href="#ga1a1ba434e56ac32d58cd224b56686b66">picoboot_update_write()</a>. <a href="#ga206684c373eba32a16008545ae533783">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

</table>

## Enumerations Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">enum</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top">picoboot_update_error_t &#123; <a href="#ga64a51271e4586d73eceabfe03ccd6935">...</a> }</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>What PicoBoot answered to the last step of <a href="#ga1a1ba434e56ac32d58cd224b56686b66">picoboot_update_write()</a>. <a href="#ga64a51271e4586d73eceabfe03ccd6935">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">enum</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top">picoboot_update_stage_t &#123; <a href="#gaad6e4a9d6c0524c822d03fd611a8b1ee">...</a> }</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>The stage <a href="#ga1a1ba434e56ac32d58cd224b56686b66">picoboot_update_write()</a> is in. <a href="#gaad6e4a9d6c0524c822d03fd611a8b1ee">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

</table>

## Functions Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga4da04b634c3e22d10d4c83e280813392">picoboot_update_load_uf2</a> (const void *uf2, u32 length, picoboot_update_image_t *image)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Split a release UF2 and check it against this PicoBoot. <a href="#ga4da04b634c3e22d10d4c83e280813392">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top">void</td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga0314dd10170d87383580013357aa566b">picoboot_update_image_free</a> (picoboot_update_image_t *image)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Free an image from <a href="#ga4da04b634c3e22d10d4c83e280813392">picoboot_update_load_uf2()</a>. <a href="#ga0314dd10170d87383580013357aa566b">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga1a1ba434e56ac32d58cd224b56686b66">picoboot_update_write</a> (const picoboot_update_image_t *image, picoboot_update_progress_t progress, void *user)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Write an image and reboot the Pico into the new firmware. <a href="#ga1a1ba434e56ac32d58cd224b56686b66">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="#ga64a51271e4586d73eceabfe03ccd6935">picoboot_update_error_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#gaeeef43d0455592c8e10a9ab68da76e11">picoboot_update_last_error</a> (void)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>What PicoBoot answered to the last step of <a href="#ga1a1ba434e56ac32d58cd224b56686b66">picoboot_update_write()</a>. <a href="#gaeeef43d0455592c8e10a9ab68da76e11">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

</table>

## Description \{#details}

<p>Write a new firmware + boot payload from a release UF2.</p>


<p>Takes a release picoboot_full_*.uf2 — the file that is flashed over USB — and writes it into the Pico through EXI:</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyNoLineNumber">&nbsp;</span><span className="doxyLineContent"><span className="doxyHighlight"><a href="/gc/picoboot-v2/libpicoboot/api/picoboot-update-image-t">picoboot_update_image_t</a> image;</span></span></div>
<div className="doxyCodeLine"><span className="doxyNoLineNumber">&nbsp;</span><span className="doxyLineContent"><span className="doxyHighlight"><a href="#ga4da04b634c3e22d10d4c83e280813392">picoboot_update_load_uf2</a>(uf2, uf2_length, &amp;image);   </span><span className="doxyHighlightComment">// split + check against this PicoBoot</span></span></div>
<div className="doxyCodeLine"><span className="doxyNoLineNumber">&nbsp;</span><span className="doxyLineContent"><span className="doxyHighlight"><a href="#ga1a1ba434e56ac32d58cd224b56686b66">picoboot_update_write</a>(&amp;image, progress, NULL);       </span><span className="doxyHighlightComment">// ~20 s, then the Pico reboots</span></span></div>
<div className="doxyCodeLine"><span className="doxyNoLineNumber">&nbsp;</span><span className="doxyLineContent"><span className="doxyHighlight"><a href="#ga0314dd10170d87383580013357aa566b">picoboot_update_image_free</a>(&amp;image);</span></span></div>

</div>


<p>Afterwards the console must be power-cycled to boot the new payload. Once the payload is being written the old one is gone: a power cut from there on, until <a href="#ga1a1ba434e56ac32d58cd224b56686b66">picoboot_update_write()</a> returns, needs a USB recovery (hold BOOTSEL, flash the UF2). Safe without PicoBoot (the functions return <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a29c0099d32499b03a7ee0923645b7f4b">PICOBOOT_ERR_NOT_FOUND</a>).</p>


<div className="doxySectionDef">

## Typedefs

### picoboot\_update\_progress\_t \{#ga206684c373eba32a16008545ae533783}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">typedef void(*) picoboot_update_progress_t(picoboot_update_stage_t stage, u32 done, u32 total, void *user)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Progress callback of <a href="#ga1a1ba434e56ac32d58cd224b56686b66">picoboot_update_write()</a>.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">stage</td>
<td className="doxyParamItemDescription"><p>the stage</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">done</td>
<td className="doxyParamItemDescription"><p>bytes of the stage done (APPLY: 0 at its start, 1 at its end)</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">total</td>
<td className="doxyParamItemDescription"><p>bytes of the stage (APPLY: 1)</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">user</td>
<td className="doxyParamItemDescription"><p>the pointer passed to <a href="#ga1a1ba434e56ac32d58cd224b56686b66">picoboot_update_write()</a></p></td>
</tr>
</table>
</dd>
</dl>

<p>Definition at line 86 of file update.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ga206684c373eba32a16008545ae533783">86</a></span><span className="doxyLineContent"><span className="doxyHighlightKeyword">typedef</span><span className="doxyHighlight"> void (*<a href="#ga206684c373eba32a16008545ae533783">picoboot_update_progress_t</a>)(<a href="#gaad6e4a9d6c0524c822d03fd611a8b1ee">picoboot_update_stage_t</a> stage, u32 done, u32 total,</span></span></div>

</div>

</div>
</div>

</div>

<div className="doxySectionDef">

## Enumerations

### picoboot\_update\_error\_t \{#ga64a51271e4586d73eceabfe03ccd6935}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">enum picoboot_update_error_t </td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>What PicoBoot answered to the last step of <a href="#ga1a1ba434e56ac32d58cd224b56686b66">picoboot_update_write()</a>.</p>

<dl className="doxyEnumList">
<dt className="doxyEnumTableTitle">Enumeration values</dt>
<dd>
<table className="doxyEnumTable">

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_UPDATE_OK<a id="gga64a51271e4586d73eceabfe03ccd6935af9624f6e9009b523d3819161e3ff462b"></a></td>
<td className="doxyEnumItemDescription">
<p>The step went through</p>
<p>(= 0)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_UPDATE_NOT_BOOTED<a id="gga64a51271e4586d73eceabfe03ccd6935a9003578045fc11fb105c81f531865b35"></a></td>
<td className="doxyEnumItemDescription">
<p>The console was booting: power-cycle and retry</p>
<p>(= 1)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_UPDATE_STATE<a id="gga64a51271e4586d73eceabfe03ccd6935a43a299f45d4e59255027a6e4fd2779ae"></a></td>
<td className="doxyEnumItemDescription">
<p>A step out of order</p>
<p>(= 2)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_UPDATE_SIZE<a id="gga64a51271e4586d73eceabfe03ccd6935aa1e5f4d3aa5704a52b100cf44229bbe8"></a></td>
<td className="doxyEnumItemDescription">
<p>The firmware or the payload does not fit</p>
<p>(= 3)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_UPDATE_OFFSET<a id="gga64a51271e4586d73eceabfe03ccd6935a10149739fd3a60a191d9f8d522c816de"></a></td>
<td className="doxyEnumItemDescription">
<p>Bad region or offset</p>
<p>(= 4)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_UPDATE_CRC<a id="gga64a51271e4586d73eceabfe03ccd6935a1628c3223fc02a5c3215f8ac1868efa9"></a></td>
<td className="doxyEnumItemDescription">
<p>What PicoBoot wrote is not what was sent</p>
<p>(= 5)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_UPDATE_IMAGE<a id="gga64a51271e4586d73eceabfe03ccd6935a11a3023e08be68f9950d91a62964586b"></a></td>
<td className="doxyEnumItemDescription">
<p>The firmware is not for this board</p>
<p>(= 6)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_UPDATE_OP<a id="gga64a51271e4586d73eceabfe03ccd6935af73e7e7d3265cec3707120b5af85a00f"></a></td>
<td className="doxyEnumItemDescription">
<p>PicoBoot does not know the step</p>
<p>(= 7)</p>
</td>
</tr>

</table>
</dd>
</dl>

<p>Definition at line 58 of file update.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ga64a51271e4586d73eceabfe03ccd6935">58</a></span><span className="doxyLineContent"><span className="doxyHighlightKeyword">typedef</span><span className="doxyHighlight"> </span><span className="doxyHighlightKeyword">enum</span><span className="doxyHighlight"> &#123;</span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gga64a51271e4586d73eceabfe03ccd6935af9624f6e9009b523d3819161e3ff462b">59</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#gga64a51271e4586d73eceabfe03ccd6935af9624f6e9009b523d3819161e3ff462b">PICOBOOT_UPDATE_OK</a> = 0,         </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gga64a51271e4586d73eceabfe03ccd6935a9003578045fc11fb105c81f531865b35">60</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#gga64a51271e4586d73eceabfe03ccd6935a9003578045fc11fb105c81f531865b35">PICOBOOT_UPDATE_NOT_BOOTED</a> = 1, </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gga64a51271e4586d73eceabfe03ccd6935a43a299f45d4e59255027a6e4fd2779ae">61</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#gga64a51271e4586d73eceabfe03ccd6935a43a299f45d4e59255027a6e4fd2779ae">PICOBOOT_UPDATE_STATE</a> = 2,      </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gga64a51271e4586d73eceabfe03ccd6935aa1e5f4d3aa5704a52b100cf44229bbe8">62</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#gga64a51271e4586d73eceabfe03ccd6935aa1e5f4d3aa5704a52b100cf44229bbe8">PICOBOOT_UPDATE_SIZE</a> = 3,       </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gga64a51271e4586d73eceabfe03ccd6935a10149739fd3a60a191d9f8d522c816de">63</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#gga64a51271e4586d73eceabfe03ccd6935a10149739fd3a60a191d9f8d522c816de">PICOBOOT_UPDATE_OFFSET</a> = 4,     </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gga64a51271e4586d73eceabfe03ccd6935a1628c3223fc02a5c3215f8ac1868efa9">64</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#gga64a51271e4586d73eceabfe03ccd6935a1628c3223fc02a5c3215f8ac1868efa9">PICOBOOT_UPDATE_CRC</a> = 5,        </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gga64a51271e4586d73eceabfe03ccd6935a11a3023e08be68f9950d91a62964586b">65</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#gga64a51271e4586d73eceabfe03ccd6935a11a3023e08be68f9950d91a62964586b">PICOBOOT_UPDATE_IMAGE</a> = 6,      </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gga64a51271e4586d73eceabfe03ccd6935af73e7e7d3265cec3707120b5af85a00f">66</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#gga64a51271e4586d73eceabfe03ccd6935af73e7e7d3265cec3707120b5af85a00f">PICOBOOT_UPDATE_OP</a> = 7,         </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber">67</span><span className="doxyLineContent"><span className="doxyHighlight">} <a href="#ga64a51271e4586d73eceabfe03ccd6935">picoboot_update_error_t</a>;</span></span></div>

</div>

</div>
</div>

### picoboot\_update\_stage\_t \{#gaad6e4a9d6c0524c822d03fd611a8b1ee}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">enum picoboot_update_stage_t </td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>The stage <a href="#ga1a1ba434e56ac32d58cd224b56686b66">picoboot_update_write()</a> is in.</p>

<dl className="doxyEnumList">
<dt className="doxyEnumTableTitle">Enumeration values</dt>
<dd>
<table className="doxyEnumTable">

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_UPDATE_STAGE_FIRMWARE<a id="ggaad6e4a9d6c0524c822d03fd611a8b1eeaa17bf0a78b86eaf5841d671ebd50ea1e"></a></td>
<td className="doxyEnumItemDescription">
<p>Staging the firmware (nothing changed yet)</p>
<p>(= 0)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_UPDATE_STAGE_PAYLOAD<a id="ggaad6e4a9d6c0524c822d03fd611a8b1eeaa1f76c05065432d0fa1c0d846e0ff5a0"></a></td>
<td className="doxyEnumItemDescription">
<p>Writing the payload (the old one is gone)</p>
<p>(= 1)</p>
</td>
</tr>

<tr className="doxyEnumItem">
<td className="doxyEnumItemName">PICOBOOT_UPDATE_STAGE_APPLY<a id="ggaad6e4a9d6c0524c822d03fd611a8b1eea08772b9a10f58e3806650d9b185d6b1c"></a></td>
<td className="doxyEnumItemDescription">
<p>PicoBoot copies the firmware and reboots</p>
<p>(= 2)</p>
</td>
</tr>

</table>
</dd>
</dl>

<p>Definition at line 72 of file update.h.</p>


<div className="doxyProgramListing">

<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#gaad6e4a9d6c0524c822d03fd611a8b1ee">72</a></span><span className="doxyLineContent"><span className="doxyHighlightKeyword">typedef</span><span className="doxyHighlight"> </span><span className="doxyHighlightKeyword">enum</span><span className="doxyHighlight"> &#123;</span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggaad6e4a9d6c0524c822d03fd611a8b1eeaa17bf0a78b86eaf5841d671ebd50ea1e">73</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggaad6e4a9d6c0524c822d03fd611a8b1eeaa17bf0a78b86eaf5841d671ebd50ea1e">PICOBOOT_UPDATE_STAGE_FIRMWARE</a> = 0, </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggaad6e4a9d6c0524c822d03fd611a8b1eeaa1f76c05065432d0fa1c0d846e0ff5a0">74</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggaad6e4a9d6c0524c822d03fd611a8b1eeaa1f76c05065432d0fa1c0d846e0ff5a0">PICOBOOT_UPDATE_STAGE_PAYLOAD</a> = 1,  </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber"><a href="#ggaad6e4a9d6c0524c822d03fd611a8b1eea08772b9a10f58e3806650d9b185d6b1c">75</a></span><span className="doxyLineContent"><span className="doxyHighlight">    <a href="#ggaad6e4a9d6c0524c822d03fd611a8b1eea08772b9a10f58e3806650d9b185d6b1c">PICOBOOT_UPDATE_STAGE_APPLY</a> = 2,    </span></span></div>
<div className="doxyCodeLine"><span className="doxyLineNumber">76</span><span className="doxyLineContent"><span className="doxyHighlight">} <a href="#gaad6e4a9d6c0524c822d03fd611a8b1ee">picoboot_update_stage_t</a>;</span></span></div>

</div>

</div>
</div>

</div>

<div className="doxySectionDef">

## Functions

### picoboot\_update\_image\_free() \{#ga0314dd10170d87383580013357aa566b}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">void picoboot_update_image_free (<a href="/gc/picoboot-v2/libpicoboot/api/picoboot-update-image-t">picoboot_update_image_t</a> * image)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Free an image from <a href="#ga4da04b634c3e22d10d4c83e280813392">picoboot_update_load_uf2()</a>.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">image</td>
<td className="doxyParamItemDescription"><p>the image; may be NULL</p></td>
</tr>
</table>
</dd>
</dl>

<p>Definition at line 111 of file update.h.</p>

</div>
</div>

### picoboot\_update\_last\_error() \{#gaeeef43d0455592c8e10a9ab68da76e11}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_update_error_t picoboot_update_last_error (void)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>What PicoBoot answered to the last step of <a href="#ga1a1ba434e56ac32d58cd224b56686b66">picoboot_update_write()</a>.</p>


<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p>the answer</p></dd>
</dl>


<p>Definition at line 131 of file update.h.</p>

</div>
</div>

### picoboot\_update\_load\_uf2() \{#ga4da04b634c3e22d10d4c83e280813392}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_update_load_uf2 (const void * uf2, u32 length, <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-update-image-t">picoboot_update_image_t</a> * image)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Split a release UF2 and check it against this PicoBoot.</p>


<p>Checks the chip family, the firmware's binary info (program "PicoBoot", its pico_board = this board) and image tag, and the flash space. Free <span className="doxyComputerOutput">image</span> with <a href="#ga0314dd10170d87383580013357aa566b">picoboot_update_image_free()</a> whatever this returned.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">uf2</td>
<td className="doxyParamItemDescription"><p>the picoboot_full_*.uf2 file's bytes</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">length</td>
<td className="doxyParamItemDescription"><p>its size</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">image</td>
<td className="doxyParamItemDescription"><p>receives the firmware and the payload</p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a>, or <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549ac8862d91c6c093c11159eac49d24c14a">PICOBOOT_ERR_INVALID_ARG</a>: not a PicoBoot release UF2, or not for this board (image-&gt;board tells which, <a href="/gc/picoboot-v2/libpicoboot/api/info#gga0c1eac9fba16c7879c205e80e026eb84ae5efcc30dd16a73b45bbc60f2b317b24">PICOBOOT_BOARD_UNKNOWN</a>: no PicoBoot binary info), or another error</p></dd>
</dl>


<p>Definition at line 103 of file update.h.</p>

</div>
</div>

### picoboot\_update\_write() \{#ga1a1ba434e56ac32d58cd224b56686b66}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_update_write (const <a href="/gc/picoboot-v2/libpicoboot/api/picoboot-update-image-t">picoboot_update_image_t</a> * image, <a href="#ga206684c373eba32a16008545ae533783">picoboot_update_progress_t</a> progress, void * user)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Write an image and reboot the Pico into the new firmware.</p>


<p>Returns once PicoBoot answers again.</p>


<dl className="doxyParamsList">
<dt className="doxyParamsTableTitle">Parameters</dt>
<dd>
<table className="doxyParamsTable">
<tr className="doxyParamItem">
<td className="doxyParamItemName">image</td>
<td className="doxyParamItemDescription"><p>the image from <a href="#ga4da04b634c3e22d10d4c83e280813392">picoboot_update_load_uf2()</a></p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">progress</td>
<td className="doxyParamItemDescription"><p>called as the update goes; may be NULL</p></td>
</tr>
<tr className="doxyParamItem">
<td className="doxyParamItemName">user</td>
<td className="doxyParamItemDescription"><p>passed to <span className="doxyComputerOutput">progress</span></p></td>
</tr>
</table>
</dd>
</dl>

<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a>, or an error: <a href="#gaeeef43d0455592c8e10a9ab68da76e11">picoboot_update_last_error()</a> tells what PicoBoot said</p></dd>
</dl>


<p>Definition at line 123 of file update.h.</p>

</div>
</div>

</div>

<hr/>

<p className="doxyGeneratedBy">Generated via <a href="https://xpack.github.io/doxygen2docusaurus">doxygen2docusaurus</a> 2.2.8 by <a href="https://www.doxygen.nl">Doxygen</a> 1.18.0.</p>

</div>
