---

# DO NOT EDIT!
# Automatically generated via doxygen2docusaurus by Doxygen.

title: Network interface
slug: /gc/picoboot-v2/libpicoboot/api/net
custom_edit_url: null
toc_max_heading_level: 4
keywords:
  - doxygen
  - reference
  - group

---

<div className="doxyPage">

# Network interface

<p>PicoBoot WiFi as a libogc network interface: if_config(), sockets. <a href="#details">More...</a></p>

## Functions Index

<table className="doxyMembersIndex">

<tr className="doxyMemberIndexItem">
<td className="doxyMemberIndexItemType" align="left" vAlign="top"><a href="/gc/picoboot-v2/libpicoboot/api/status#gacf0bc69dae75079ce92c035abc4e4549">picoboot_status_t</a></td>
<td className="doxyMemberIndexItemName" align="left" vAlign="top"><a href="#ga9d9df1c405fb9e64bffdba471424bbab">picoboot_net_register</a> (void)</td>
</tr>
<tr className="doxyMemberIndexDescription">
<td className="doxyMemberIndexDescriptionLeft"></td>
<td className="doxyMemberIndexDescriptionRight">
<p>Register the PicoBoot WiFi network interface with libogc's network stack. <a href="#ga9d9df1c405fb9e64bffdba471424bbab">More...</a></p>
</td>
</tr>
<tr className="doxyMemberIndexSeparator">
<td className="doxyMemberIndexSeparator" colSpan="2"></td>
</tr>

</table>

## Description \{#details}

<p>PicoBoot WiFi as a libogc network interface: if_config(), sockets.</p>


<p>Shares the transport of <a href="/gc/picoboot-v2/libpicoboot/api/wifi">WiFi</a>, so the WiFi functions can be called while the network is up.</p>


<div className="doxySectionDef">

## Functions

### picoboot\_net\_register() \{#ga9d9df1c405fb9e64bffdba471424bbab}

<div className="doxyMemberItem">
<div className="doxyMemberProto">
<table className="doxyMemberLabels">
<tr className="doxyMemberLabels">
<td className="doxyMemberLabelsLeft">
<table className="doxyMemberName">
<tr>
<td className="doxyMemberName">picoboot_status_t picoboot_net_register (void)</td>
</tr>
</table>
</td>
</tr>
</table>
</div>
<div className="doxyMemberDoc">

<p>Register the PicoBoot WiFi network interface with libogc's network stack.</p>


<p>Call before if_config() / if_configex(): those try the built-in adapters first, then this one, which brings WiFi up, joins the saved network, and waits for the link (up to ~20 s). Requires libogc2 with net_register_netif().</p>


<dl className="doxySectionUser">
<dt>Returns</dt>
<dd><p><a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a9ba997d490c563d47e3a6f02cc19f059">PICOBOOT_OK</a>, or <a href="/gc/picoboot-v2/libpicoboot/api/status#ggacf0bc69dae75079ce92c035abc4e4549a55307540fdc95c62fde53d095cbdcb3c">PICOBOOT_ERR_BUSY</a> if libogc did not take the interface</p></dd>
</dl>


<p>Definition at line 35 of file net.h.</p>

</div>
</div>

</div>

<hr/>

<p className="doxyGeneratedBy">Generated via <a href="https://xpack.github.io/doxygen2docusaurus">doxygen2docusaurus</a> 2.2.8 by <a href="https://www.doxygen.nl">Doxygen</a> 1.18.0.</p>

</div>
