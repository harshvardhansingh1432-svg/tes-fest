import{u as Qs,m as Le,h as tl}from"./runtime-chunk-IGLC6SPE-BwFIEW__.js";import{n as el}from"./runtime-chunk-CVUJ3GMH-z0EVCgfT.js";import{i as nl}from"./runtime-chunk-GFTBNL2W-Dz-r1c36.js";import{$ as _t,ar as Ri,aB as il,c7 as ua,S as le,j as De,f as jt,aZ as Pn,u as Te,aF as vn,h as Ye,C as ze,aQ as tr,aG as al,aH as rl,as as li,a0 as Bi,M as st,aY as Sn,ew as Do,ex as ol,ey as Zn,b as an,cS as sl,au as mn,D as tn,n as se,T as En,t as ll,c1 as oe,L as Lo,ct as er,b_ as ie,g as ae,e as Mt,r as Li,bk as Xn,x as Uo,z as nr,bB as ce,ez as cl,ap as ul,l as No,eA as dl,Q as ai,a1 as rn,aC as We,aD as ui,o as Ra,bs as Ui,eB as fl,a as jn,b$ as Io,c0 as Qt,cE as kn,cK as di,cl as Dn,eC as pl,W as _e,p as wn,aj as Vi,bZ as hl,k as Bn,cI as Oo,cJ as Fo,cL as ml,cM as vl,cy as gl,cz as _l,cA as Ni,cm as zo,cB as xl,cG as Sl,i as bn,cD as fi,Y as Tl,cC as Bo,cF as Vo,dj as Go,dk as Ji,dl as Qi,dm as ta,dn as ea,dp as ir,dq as ar,dr as rr,ds as or,dt as sr,du as lr,dv as cr,dw as ur,dx as dr,ci as da,dy as fr,dz as pr,dA as hr,dB as mr,dC as vr,dD as gr,dE as _r,dF as xr,dG as Sr,dH as Tr,dI as br,dJ as wr,dK as Er,dL as Mr,dM as yr,dN as Cr,dO as Rr,dP as Ar,dQ as Pr,dR as Dr,ch as fa,dS as Lr,dg as Ur,d1 as bl,d2 as wl,bz as ei,eD as El,eE as Ml,eF as yl,eG as Cl,bp as Rl,d3 as Al,bA as Pl,d4 as Dl,bo as Ll,d5 as Ul,d6 as Nl,cs as Il,d7 as Ol,bm as Fl,bn as zl,a5 as Ai,bN as Bl,cU as na,cV as wi,cW as Vl,cX as Gl,co as Hl,c2 as Aa,cY as kl,c3 as Pa,cn as Wl,cZ as $l,c_ as Xl,cO as ia,cP as aa,ev as Ho,b1 as Pt,eH as Jn,eI as jl,cQ as Gi,er as Nr,eu as ql,eJ as ko,ep as Wo,eK as pa,eL as Yl,eM as Kl,eN as Zl,X as Jl,c5 as Ql,c6 as ri,c8 as tc,dc as ec,dd as nc,de as ic,df as ac,dh as rc,y as oc,di as sc,d8 as lc,d9 as Ir,da as cc,bl as uc,bP as Or,bO as Fr,bQ as zr,d0 as Br,at as dc,c$ as $o,c9 as Ii,ca as pi,bY as Da,e4 as fc,e5 as pc,b3 as hc,eO as Vr,eP as Ne,eQ as Xo,aL as jo,aN as qo,aO as Yo,aP as Ko,aM as Zo,cg as Jo,cv as mc,cw as vc,cx as gc,A as _c,db as xc,en as Sc,em as Tc,eR as bc,eS as wc,am as Ln,a$ as pt,bi as pn,bh as xn,ah as La,eT as Ec,eU as Mc,eV as yc,eW as Cc,af as Qo,b0 as qn,ag as Ke,eX as Gr,eY as Rc,a8 as ha,ak as Ac,al as Pc,eZ as Hr,bx as Dc,by as Lc,e2 as Uc,ac as ma,a2 as Nc,a9 as Ic,aa as Oc,ab as Fc,ad as Ei,an as zc,ao as Bc,ae as Mi,a6 as kr,a7 as Vc,ai as Gc,a3 as Hc,a4 as kc}from"./runtime-updater-7YDUOTW5-D4Ma2GVX.js";import{t as Oi,L as va,o as Wc,n as $c,H as Xc,z as mi,j as Wr,d as ts,I as es,c as ns,s as vi,i as jc,l as qc,Y as $r}from"./runtime-chunk-AEQIW2XG-1-f4A3NJ.js";import{e as Yc,a as Kc,f as Zc}from"./runtime-chunk-FET6WSRM-Dr7ZWIyq.js";import"./index-Cw2aoAlA.js";var Tn=class{constructor(t){if(this.hashProperties=void 0,this.isNode=!0,this.shortcuts={},Tn.uuidContext===null)throw new Error("plz startContext");Tn.uuidContext===Tn.globalContext?this.uuid="_gid"+Tn.uuidContext.nodeContextUuid++:this.uuid="_uid"+Tn.uuidContext.nodeContextUuid++,this.type=t,this.name=""}static startContext(t){this.uuidContext===null||this.uuidContext===Tn.globalContext?this.uuidContext=t:console.error("Can't start context twice")}static endContext(t){this.uuidContext!==t&&console.error("Can't end context twice"),this.uuidContext=null}analyze(t,n){n=n??{},t.analyzing=!0,this.build(t.addFlow(n.slot,n.cache,n.context),"v4"),t.clearVertexNodeCode(),t.clearFragmentNodeCode(),t.removeFlow(),t.analyzing=!1}analyzeAndFlow(t,n,e){return e=e??{},this.analyze(t,e),this.flow(t,n,e)}flow(t,n,e){e=e??{},t.addFlow(e.slot,e.cache,e.context);let i={result:this.build(t,n),code:t.clearNodeCode(),extra:t.context.extra};return t.removeFlow(),i}build(t,n,e){n=n??this.getType(t,n);let i=t.getNodeData(e??this);return t.analyzing&&this.appendDepsNode(t,i,n),t.nodes.indexOf(this)===-1&&t.nodes.push(this),this.updateFrame!==void 0&&t.updaters.indexOf(this)===-1&&t.updaters.push(this),this.generate(t,n,e)}updateFrame(t){}generateReadonly(t,n,e,i,a,r){return""}generate(t,n,e,i,a){return""}parse(t,n,e,i){}appendDepsNode(t,n,e){n.deps=(n.deps||0)+1;let i=t.getTypeLength(e);(i>(n.outputMax||0)||this.getType(t,e))&&(n.outputMax=i,n.output=e)}setName(t){this.name=t}getName(){return this.name}getType(t,n){return n==="sampler2D"||n==="samplerCube"?n:this.type}},ue=Tn;ue.globalContext={nodeContextUuid:0},ue.uuidContext=Tn.globalContext;var Ot=class extends ue{constructor(t,n){super(t),this.scope="",n=n??{},this.shared=n.shared===void 0||n.shared,this.unique=n.unique!==void 0&&n.unique}build(t,n,e,i){if(n=n??this.getType(t),this.getShared(t,n)){let a=this.getUnique(t,n);a&&this.uuid===void 0&&(this.uuid=Vi.generateUUID()),e=t.getUUID(e??this.getUUID(),!a);let r=t.getNodeData(e),o=r.output||this.getType(t);if(t.analyzing)return(r.deps||0)>0||this.getLabel()?(this.appendDepsNode(t,r,n),this.generate(t,n,e)):super.build(t,n,e);if(a)return r.name=r.name||super.build(t,n,e),r.name;if(!this.getLabel()&&(!this.getShared(t,o)||t.context.ignoreCache||r.deps===1))return super.build(t,n,e);e=this.getUUID(!1);let l=this.getTemp(t,e);if(l)return t.format(l,o,n);{l=super.generate(t,n,e,r.output,i);let c=this.generate(t,o,e);return t.addNodeCode(l+" = "+c+";"),t.format(l,o,n)}}return super.build(t,n,e)}getShared(t,n){return n!=="sampler2D"&&n!=="samplerCube"&&this.shared}getUnique(t,n){return this.unique}setLabel(t){return this.label=t,this}getLabel(){return this.label}getUUID(t){let n=this.uuid;return typeof this.scope=="string"&&(n=this.scope+"-"+n),n}getTemp(t,n){n=n||this.uuid;let e=t.getVars()[n];return e?e.name:void 0}generate(t,n,e,i,a){return this.getShared(t,n)||console.error("TempNode is not shared"),e=e??this.uuid,t.getTempVar(e,i??this.getType(t),a,this.getLabel()).name}},Fe=new class{constructor(){this.nodes={},this.keywords={}}add(t){this.nodes[t.name]=t}addKeyword(t,n,e){e=e===void 0||e,this.keywords[t]={callback:n,cache:e}}remove(t){delete this.nodes[t.name]}removeKeyword(t){delete this.keywords[t]}get(t){return this.nodes[t]}getKeyword(t,n){return this.keywords[t].callback(n)}getKeywordData(t){return this.keywords[t]}contains(t){return this.nodes[t]!==void 0}containsKeyword(t){return this.keywords[t]!==void 0}},Jc=/^\s*([a-z_0-9]+)\s([a-z_0-9]+)\s*\((.*?)\)/i,Xr=/[a-z_0-9]+/gi,Y=class extends Ot{constructor(t,n,e,i,a){super(a),this.src="",this.nodeType="Function",this.useKeywords=!0,this.includes=[],this.extensions={},this.keywords={},this.isMethod=a===void 0,this.isInterface=!1,this.parse(t,n,e,i)}getShared(t,n){return!this.isMethod}getType(t){return t.getTypeByFormat(this.type)}getInputByName(t){if(this.inputs){let n=this.inputs.length;for(;n--;)if(this.inputs[n].name===t)return this.inputs[n]}}getIncludeByName(t){if(this.includes){let n=this.includes.length;for(;n--;)if(this.includes[n].name===t)return this.includes[n]}}generate(t,n,e,i,a){let r,o=0,l=this.src;if(this.includes)for(let u=0;u<this.includes.length;u++)t.include(this.includes[u],this);for(let u in this.extensions)t.extensions[u]=!0;let c=[];for(;r=Xr.exec(this.src);)c.push(r);for(let u=0;u<c.length;u++){let s=c[u],h=s[0],S=!this.isMethod||!this.getInputByName(h),g=h;if(this.keywords[h]||this.useKeywords&&S&&Fe.containsKeyword(h)){let T=this.keywords[h];if(!T){let d=Fe.getKeywordData(h);d.cache&&(T=t.keywords[h]),T=T||Fe.getKeyword(h,t),d.cache&&(t.keywords[h]=T)}g=T.build(t)}h!==g&&l[s.index+o-1]!=="."&&(l=l.substring(0,s.index+o)+g+l.substring(s.index+h.length+o),o+=g.length-h.length),this.getIncludeByName(g)===void 0&&Fe.contains(g)&&t.include(Fe.get(g))}return n==="source"?l:this.isMethod?(this.isInterface||t.include(this,void 0,l),this.name):t.format("( "+l+" )",this.getType(t),n)}parse(t,n,e,i){if(this.src=t||"",this.includes=n??[],this.extensions=e??{},this.keywords=i??{},this.isMethod){let a=Jc.exec(this.src);if(this.inputs=[],a&&a.length==4){this.type=a[1],this.name=a[2];let r=a[3].match(Xr);if(r){let o=0;for(;o<r.length;){let l,c=r[o++];c==="in"||c==="out"||c==="inout"?l=r[o++]:(l=c,c="");let u=r[o++];this.inputs.push({name:u,type:l,qualifier:c})}}this.isInterface=this.src.indexOf("{")===-1}else this.type="",this.name=""}}};function Qc(){let t=null,n=!1,e=null,i=null;function a(r,o){e(r,o),i=t.requestAnimationFrame(a)}return{start:function(){n!==!0&&e!==null&&t!==null&&(i=t.requestAnimationFrame(a),n=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){e=r},setContext:function(r){t=r}}}function tu(t){let n=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),n.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let i=n.get(e);i&&(t.deleteBuffer(i.buffer),n.delete(e))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let r=n.get(e);return void((!r||r.version<e.version)&&n.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let a=n.get(e);if(a===void 0)n.set(e,(function(r,o){let l,c=r.array,u=r.usage,s=c.byteLength,h=t.createBuffer();if(t.bindBuffer(o,h),t.bufferData(o,c,u),r.onUploadCallback(),c instanceof Float32Array)l=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)l=t.HALF_FLOAT;else if(c instanceof Uint16Array)l=r.isFloat16BufferAttribute?t.HALF_FLOAT:t.UNSIGNED_SHORT;else if(c instanceof Int16Array)l=t.SHORT;else if(c instanceof Uint32Array)l=t.UNSIGNED_INT;else if(c instanceof Int32Array)l=t.INT;else if(c instanceof Int8Array)l=t.BYTE;else if(c instanceof Uint8Array)l=t.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);l=t.UNSIGNED_BYTE}return{buffer:h,type:l,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:s}})(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,o,l){let c=o.array,u=o.updateRanges;if(t.bindBuffer(l,r),u.length===0)t.bufferSubData(l,0,c);else{u.sort((h,S)=>h.start-S.start);let s=0;for(let h=1;h<u.length;h++){let S=u[s],g=u[h];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++s,u[s]=g)}u.length=s+1;for(let h=0,S=u.length;h<S;h++){let g=u[h];t.bufferSubData(l,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}o.clearUpdateRanges()}o.onUploadCallback()})(a.buffer,e,i),a.version=e.version}}}}var ft={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} `,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} `,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Q={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Mt},probesMax:{value:new Mt},probesResolution:{value:new Mt}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},en={basic:{uniforms:Ne([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Ne([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Ne([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Ne([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Ne([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new se(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Ne([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Ne([Q.points,Q.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Ne([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Ne([Q.common,Q.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Ne([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Ne([Q.sprite,Q.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Ne([Q.common,Q.displacementmap,{referencePosition:{value:new Mt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Ne([Q.lights,Q.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};en.physical={uniforms:Ne([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var yi={r:0,b:0,g:0},eu=new En,is=new Pt;function nu(t,n,e,i,a,r){let o,l,c=new se(0),u=a===!0?0:1,s=null,h=0,S=null;function g(d){let w=d.isScene===!0?d.background:null;if(w&&w.isTexture){let f=d.backgroundBlurriness>0;w=n.get(w,f)}return w}function T(d,w){d.getRGB(yi,ko(t)),e.buffers.color.setClear(yi.r,yi.g,yi.b,w,r)}return{getClearColor:function(){return c},setClearColor:function(d,w=1){c.set(d),u=w,T(c,u)},getClearAlpha:function(){return u},setClearAlpha:function(d){u=d,T(c,u)},render:function(d){let w=!1,f=g(d);f===null?T(c,u):f&&f.isColor&&(T(f,1),w=!0);let _=t.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(t.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))},addToRenderList:function(d,w){let f=g(w);f&&(f.isCubeTexture||f.mapping===Gi)?(l===void 0&&(l=new jn(new Wo(1,1,1),new _e({name:"BackgroundCubeMaterial",uniforms:pa(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,U,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=f,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(eu.makeRotationFromEuler(w.backgroundRotation)).transpose(),f.isCubeTexture&&f.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(is),l.material.toneMapped=ce.getTransfer(f.colorSpace)!==Qt,(s!==f||h!==f.version||S!==t.toneMapping)&&(l.material.needsUpdate=!0,s=f,h=f.version,S=t.toneMapping),l.layers.enableAll(),d.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new jn(new Yl(2,2),new _e({name:"BackgroundMaterial",uniforms:pa(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,o.material.toneMapped=ce.getTransfer(f.colorSpace)!==Qt,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),(s!==f||h!==f.version||S!==t.toneMapping)&&(o.material.needsUpdate=!0,s=f,h=f.version,S=t.toneMapping),o.layers.enableAll(),d.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function iu(t,n){let e=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},a=u(null),r=a,o=!1;function l(f){return t.bindVertexArray(f)}function c(f){return t.deleteVertexArray(f)}function u(f){let _=[],U=[],D=[];for(let L=0;L<e;L++)_[L]=0,U[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:U,attributeDivisors:D,object:f,attributes:{},index:null}}function s(){let f=r.newAttributes;for(let _=0,U=f.length;_<U;_++)f[_]=0}function h(f){S(f,0)}function S(f,_){let U=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;U[f]=1,D[f]===0&&(t.enableVertexAttribArray(f),D[f]=1),L[f]!==_&&(t.vertexAttribDivisor(f,_),L[f]=_)}function g(){let f=r.newAttributes,_=r.enabledAttributes;for(let U=0,D=_.length;U<D;U++)_[U]!==f[U]&&(t.disableVertexAttribArray(U),_[U]=0)}function T(f,_,U,D,L,E,O){O===!0?t.vertexAttribIPointer(f,_,U,L,E):t.vertexAttribPointer(f,_,U,D,L,E)}function d(){w(),o=!0,r!==a&&(r=a,l(r.object))}function w(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:function(f,_,U,D,L){let E=!1,O=(function(Z,P,$,K){let nt=K.wireframe===!0,at=i[P.id];at===void 0&&(at={},i[P.id]=at);let k=Z.isInstancedMesh===!0?Z.id:0,j=at[k];j===void 0&&(j={},at[k]=j);let W=j[$.id];W===void 0&&(W={},j[$.id]=W);let N=W[nt];return N===void 0&&(N=u(t.createVertexArray()),W[nt]=N),N})(f,D,U,_);r!==O&&(r=O,l(r.object)),E=(function(Z,P,$,K){let nt=r.attributes,at=P.attributes,k=0,j=$.getAttributes();for(let W in j)if(j[W].location>=0){let N=nt[W],dt=at[W];if(dt===void 0&&(W==="instanceMatrix"&&Z.instanceMatrix&&(dt=Z.instanceMatrix),W==="instanceColor"&&Z.instanceColor&&(dt=Z.instanceColor)),N===void 0||N.attribute!==dt||dt&&N.data!==dt.data)return!0;k++}return r.attributesNum!==k||r.index!==K})(f,D,U,L),E&&(function(Z,P,$,K){let nt={},at=P.attributes,k=0,j=$.getAttributes();for(let W in j)if(j[W].location>=0){let N=at[W];N===void 0&&(W==="instanceMatrix"&&Z.instanceMatrix&&(N=Z.instanceMatrix),W==="instanceColor"&&Z.instanceColor&&(N=Z.instanceColor));let dt={};dt.attribute=N,N&&N.data&&(dt.data=N.data),nt[W]=dt,k++}r.attributes=nt,r.attributesNum=k,r.index=K})(f,D,U,L),L!==null&&n.update(L,t.ELEMENT_ARRAY_BUFFER),(E||o)&&(o=!1,(function(Z,P,$,K){s();let nt=K.attributes,at=$.getAttributes(),k=P.defaultAttributeValues;for(let j in at){let W=at[j];if(W.location>=0){let N=nt[j];if(N===void 0&&(j==="instanceMatrix"&&Z.instanceMatrix&&(N=Z.instanceMatrix),j==="instanceColor"&&Z.instanceColor&&(N=Z.instanceColor)),N!==void 0){let dt=N.normalized,yt=N.itemSize,Kt=n.get(N);if(Kt===void 0)continue;let Ft=Kt.buffer,Ct=Kt.type,re=Kt.bytesPerElement,de=Ct===t.INT||Ct===t.UNSIGNED_INT||N.gpuType===zo;if(N.isInterleavedBufferAttribute){let mt=N.data,Nt=mt.stride,Zt=N.offset;if(mt.isInstancedInterleavedBuffer){for(let $t=0;$t<W.locationSize;$t++)S(W.location+$t,mt.meshPerAttribute);Z.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let $t=0;$t<W.locationSize;$t++)h(W.location+$t);t.bindBuffer(t.ARRAY_BUFFER,Ft);for(let $t=0;$t<W.locationSize;$t++)T(W.location+$t,yt/W.locationSize,Ct,dt,Nt*re,(Zt+yt/W.locationSize*$t)*re,de)}else{if(N.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)S(W.location+mt,N.meshPerAttribute);Z.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let mt=0;mt<W.locationSize;mt++)h(W.location+mt);t.bindBuffer(t.ARRAY_BUFFER,Ft);for(let mt=0;mt<W.locationSize;mt++)T(W.location+mt,yt/W.locationSize,Ct,dt,yt*re,yt/W.locationSize*mt*re,de)}}else if(k!==void 0){let dt=k[j];if(dt!==void 0)switch(dt.length){case 2:t.vertexAttrib2fv(W.location,dt);break;case 3:t.vertexAttrib3fv(W.location,dt);break;case 4:t.vertexAttrib4fv(W.location,dt);break;default:t.vertexAttrib1fv(W.location,dt)}}}}g()})(f,_,U,D),L!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(L).buffer))},reset:d,resetDefaultState:w,dispose:function(){d();for(let f in i){let _=i[f];for(let U in _){let D=_[U];for(let L in D){let E=D[L];for(let O in E)c(E[O].object),delete E[O];delete D[L]}}delete i[f]}},releaseStatesOfGeometry:function(f){if(i[f.id]===void 0)return;let _=i[f.id];for(let U in _){let D=_[U];for(let L in D){let E=D[L];for(let O in E)c(E[O].object),delete E[O];delete D[L]}}delete i[f.id]},releaseStatesOfObject:function(f){for(let _ in i){let U=i[_],D=f.isInstancedMesh===!0?f.id:0,L=U[D];if(L!==void 0){for(let E in L){let O=L[E];for(let Z in O)c(O[Z].object),delete O[Z];delete L[E]}delete U[D],Object.keys(U).length===0&&delete i[_]}}},releaseStatesOfProgram:function(f){for(let _ in i){let U=i[_];for(let D in U){let L=U[D];if(L[f.id]===void 0)continue;let E=L[f.id];for(let O in E)c(E[O].object),delete E[O];delete L[f.id]}}},initAttributes:s,enableAttribute:h,disableUnusedAttributes:g}}function au(t,n,e){let i;this.setMode=function(a){i=a},this.render=function(a,r){t.drawArrays(i,a,r),e.update(r,i,1)},this.renderInstances=function(a,r,o){o!==0&&(t.drawArraysInstanced(i,a,r,o),e.update(r,i,o))},this.renderMultiDraw=function(a,r,o){if(o===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,r,0,o);let l=0;for(let c=0;c<o;c++)l+=r[c];e.update(l,i,1)}}function ru(t,n,e,i){let a;function r(s){if(s==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";s="mediump"}return s==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(ie("WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&n.has("EXT_clip_control");return e.reversedDepthBuffer===!0&&u===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),{isWebGL2:!0,getMaxAnisotropy:function(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){let s=n.get("EXT_texture_filter_anisotropic");a=t.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a},getMaxPrecision:r,textureFormatReadable:function(s){return!(s!==bn&&i.convert(s)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))},textureTypeReadable:function(s){let h=s===Ye&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(s!==an&&i.convert(s)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&s!==ze&&!h)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:u,maxTextures:t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:t.getParameter(t.MAX_TEXTURE_SIZE),maxCubemapSize:t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:t.getParameter(t.MAX_VERTEX_ATTRIBS),maxVertexUniforms:t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:t.getParameter(t.MAX_VARYING_VECTORS),maxFragmentUniforms:t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:t.getParameter(t.MAX_SAMPLES),samples:t.getParameter(t.SAMPLES)}}function ou(t){let n=this,e=null,i=0,a=!1,r=!1,o=new hc,l=new Pt,c={value:null,needsUpdate:!1};function u(s,h,S,g){let T=s!==null?s.length:0,d=null;if(T!==0){if(d=c.value,g!==!0||d===null){let w=S+4*T,f=h.matrixWorldInverse;l.getNormalMatrix(f),(d===null||d.length<w)&&(d=new Float32Array(w));for(let _=0,U=S;_!==T;++_,U+=4)o.copy(s[_]).applyMatrix4(f,l),o.normal.toArray(d,U),d[U+3]=o.constant}c.value=d,c.needsUpdate=!0}return n.numPlanes=T,n.numIntersection=0,d}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(s,h){let S=s.length!==0||h||i!==0||a;return a=h,i=s.length,S},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(s,h){e=u(s,h,0)},this.setState=function(s,h,S){let g=s.clippingPlanes,T=s.clipIntersection,d=s.clipShadows,w=t.get(s);if(!a||g===null||g.length===0||r&&!d)r?u(null):(c.value!==e&&(c.value=e,c.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0);else{let f=r?0:i,_=4*f,U=w.clippingState||null;c.value=U,U=u(g,h,_,S);for(let D=0;D!==_;++D)U[D]=e[D];w.clippingState=U,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=f}}}is.set(-1,0,0,0,1,0,0,0,1);var as=class extends le{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let e={width:t,height:t,depth:1},i=[e,e,e,e,e,e];this.texture=new Da(i),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let e={tEquirect:{value:null}},i=`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,a=`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`,r=new Wo(5,5,5),o=new _e({name:"CubemapFromEquirect",uniforms:pa(e),vertexShader:i,fragmentShader:a,side:We,blending:wn});o.uniforms.tEquirect.value=n;let l=new jn(r,o),c=n.minFilter;return n.minFilter===Pn&&(n.minFilter=jt),(()=>{throw new Error("fromEquirectangularTexture is not supported by the Spline runtime")})().update(t,l),n.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(t,n=!0,e=!0,i=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,e,i);t.setRenderTarget(a)}};function su(t){let n=new WeakMap,e=new WeakMap;function i(r,o){return o===ia?r.mapping=Ii:o===aa&&(r.mapping=pi),r}function a(r){let o=r.target;o.removeEventListener("dispose",a);let l=n.get(o);l!==void 0&&(n.delete(o),l.dispose())}return{get:function(r,o=!1){return r==null?null:o?(function(l){if(l&&l.isTexture){let c=l.mapping,u=c===ia||c===aa,s=c===Ii||c===pi;if(u||s){let h=e.get(l),S=h!==void 0?h.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==S)throw new Error("PMREM environment-map conversion is not supported by the Spline runtime");if(h!==void 0)return h.texture;{let g=l.image;if(u&&g&&g.height>0||s&&g&&(function(T){let d=0;for(let w=0;w<6;w++)T[w]!==void 0&&d++;return d===6})(g))throw new Error("PMREM environment-map conversion is not supported by the Spline runtime");return null}}}return l})(r):(function(l){if(l&&l.isTexture){let c=l.mapping;if(c===ia||c===aa){if(n.has(l))return i(n.get(l).texture,l.mapping);{let u=l.image;if(u&&u.height>0){let s=new as(u.height);return s.fromEquirectangularTexture(t,l),n.set(l,s),l.addEventListener("dispose",a),i(s.texture,l.mapping)}return null}}}return l})(r)},dispose:function(){n=new WeakMap,e=new WeakMap}}}function lu(t){let n={};function e(i){if(n[i]!==void 0)return n[i];let a=t.getExtension(i);return n[i]=a,a}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let a=e(i);return a===null&&hl("WebGLRenderer: "+i+" extension not supported."),a}}}function cu(t,n,e,i){let a={},r=new WeakMap;function o(c){let u=c.target;u.index!==null&&n.remove(u.index);for(let h in u.attributes)n.remove(u.attributes[h]);u.removeEventListener("dispose",o),delete a[u.id];let s=r.get(u);s&&(n.remove(s),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function l(c){let u=[],s=c.index,h=c.attributes.position,S=0;if(h===void 0)return;if(s!==null){let d=s.array;S=s.version;for(let w=0,f=d.length;w<f;w+=3){let _=d[w+0],U=d[w+1],D=d[w+2];u.push(_,U,U,D,D,_)}}else{let d=h.array;S=h.version;for(let w=0,f=d.length/3-1;w<f;w+=3){let _=w+0,U=w+1,D=w+2;u.push(_,U,U,D,D,_)}}let g=new(h.count>=65535?fc:pc)(u,1);g.version=S;let T=r.get(c);T&&n.remove(T),r.set(c,g)}return{get:function(c,u){return a[u.id]===!0||(u.addEventListener("dispose",o),a[u.id]=!0,e.memory.geometries++),u},update:function(c){let u=c.attributes;for(let s in u)n.update(u[s],t.ARRAY_BUFFER)},getWireframeAttribute:function(c){let u=r.get(c);if(u){let s=c.index;s!==null&&u.version<s.version&&l(c)}else l(c);return r.get(c)}}}function uu(t,n,e){let i,a,r;this.setMode=function(o){i=o},this.setIndex=function(o){a=o.type,r=o.bytesPerElement},this.render=function(o,l){t.drawElements(i,l,a,o*r),e.update(l,i,1)},this.renderInstances=function(o,l,c){c!==0&&(t.drawElementsInstanced(i,l,a,o*r,c),e.update(l,i,c))},this.renderMultiDraw=function(o,l,c){if(c===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,a,o,0,c);let u=0;for(let s=0;s<c;s++)u+=l[s];e.update(u,i,1)}}function du(t){let n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(e,i,a){switch(n.calls++,i){case t.TRIANGLES:n.triangles+=a*(e/3);break;case t.LINES:n.lines+=a*(e/2);break;case t.LINE_STRIP:n.lines+=a*(e-1);break;case t.LINE_LOOP:n.lines+=a*e;break;case t.POINTS:n.points+=a*e;break;default:oe("WebGLInfo: Unknown draw mode:",i)}}}}function fu(t,n,e){let i=new WeakMap,a=new ae;return{update:function(r,o,l){let c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,s=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==s){let S=function(){O.dispose(),i.delete(o),o.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let g=o.morphAttributes.position!==void 0,T=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,w=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],U=0;g===!0&&(U=1),T===!0&&(U=2),d===!0&&(U=3);let D=o.attributes.position.count*U,L=1;D>n.maxTextureSize&&(L=Math.ceil(D/n.maxTextureSize),D=n.maxTextureSize);let E=new Float32Array(D*L*4*s),O=new Ho(E,D,L,s);O.type=ze,O.needsUpdate=!0;let Z=4*U;for(let P=0;P<s;P++){let $=w[P],K=f[P],nt=_[P],at=D*L*4*P;for(let k=0;k<$.count;k++){let j=k*Z;g===!0&&(a.fromBufferAttribute($,k),E[at+j+0]=a.x,E[at+j+1]=a.y,E[at+j+2]=a.z,E[at+j+3]=0),T===!0&&(a.fromBufferAttribute(K,k),E[at+j+4]=a.x,E[at+j+5]=a.y,E[at+j+6]=a.z,E[at+j+7]=0),d===!0&&(a.fromBufferAttribute(nt,k),E[at+j+8]=a.x,E[at+j+9]=a.y,E[at+j+10]=a.z,E[at+j+11]=nt.itemSize===4?a.w:1)}}h={count:s,texture:O,size:new _t(D,L)},i.set(o,h),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,e);else{let S=0;for(let T=0;T<c.length;T++)S+=c[T];let g=o.morphTargetsRelative?1:1-S;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}}}function pu(t,n,e,i,a){let r=new WeakMap;function o(l){let c=l.target;c.removeEventListener("dispose",o),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:function(l){let c=a.render.frame,u=l.geometry,s=n.get(l,u);if(r.get(s)!==c&&(n.update(s),r.set(s,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return s},dispose:function(){r=new WeakMap}}}var hu={[Jo]:"LINEAR_TONE_MAPPING",[Zo]:"REINHARD_TONE_MAPPING",[Ko]:"CINEON_TONE_MAPPING",[Yo]:"ACES_FILMIC_TONE_MAPPING",[qo]:"AGX_TONE_MAPPING",[jo]:"NEUTRAL_TONE_MAPPING",[Xo]:"CUSTOM_TONE_MAPPING"};function mu(t,n,e,i,a,r){let o=new le(n,e,{type:t,depthBuffer:a,stencilBuffer:r,samples:i?4:0,depthTexture:a?new vn(n,e):void 0}),l=new le(n,e,{type:Ye,depthBuffer:!1,stencilBuffer:!1}),c=new Ra;c.setAttribute("position",new Ui([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ui([0,2,0,0,2,0],2));let u,s=new fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new jn(c,s),S=new Io(-1,1,1,-1,0,1),g=null,T=null,d=!1,w=null,f=[],_=!1;this.setSize=function(U,D){o.setSize(U,D),l.setSize(U,D);for(let L=0;L<f.length;L++){let E=f[L];E.setSize&&E.setSize(U,D)}},this.setEffects=function(U){f=U,_=f.length>0&&f[0].isRenderPass===!0;let D=o.width,L=o.height;for(let E=0;E<f.length;E++){let O=f[E];O.setSize&&O.setSize(D,L)}},this.begin=function(U,D){if(d||U.toneMapping===mn&&f.length===0)return!1;if(w=D,D!==null){let L=D.width,E=D.height;(o.width!==L||o.height!==E)&&this.setSize(L,E)}return _===!1&&U.setRenderTarget(o),u=U.toneMapping,U.toneMapping=mn,!0},this.hasRenderPass=function(){return _},this.end=function(U,D){U.toneMapping=u,d=!0;let L=o,E=l;for(let O=0;O<f.length;O++){let Z=f[O];if(Z.enabled!==!1&&(Z.render(U,E,L,D),Z.needsSwap!==!1)){let P=L;L=E,E=P}}if(g!==U.outputColorSpace||T!==U.toneMapping){g=U.outputColorSpace,T=U.toneMapping,s.defines={},ce.getTransfer(g)===Qt&&(s.defines.SRGB_TRANSFER="");let O=hu[T];O&&(s.defines[O]=""),s.needsUpdate=!0}s.uniforms.tDiffuse.value=L.texture,U.setRenderTarget(w),U.render(h,S),w=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),l.dispose(),c.dispose(),s.dispose()}}var rs=new Bi,ga=new vn(1,1),os=new Ho,ss=new _c,ls=new Da,jr=[],qr=[],Yr=new Float32Array(16),Kr=new Float32Array(9),Zr=new Float32Array(4);function Qn(t,n,e){let i=t[0];if(i==null||i<=0||i>0)return t;let a=n*e,r=jr[a];if(r===void 0&&(r=new Float32Array(a),jr[a]=r),n!==0){i.toArray(r,0);for(let o=1,l=0;o!==n;++o)l+=e,t[o].toArray(r,l)}return r}function be(t,n){if(t.length!==n.length)return!1;for(let e=0,i=t.length;e<i;e++)if(t[e]!==n[e])return!1;return!0}function we(t,n){for(let e=0,i=n.length;e<i;e++)t[e]=n[e]}function Hi(t,n){let e=qr[n];e===void 0&&(e=new Int32Array(n),qr[n]=e);for(let i=0;i!==n;++i)e[i]=t.allocateTextureUnit();return e}function vu(t,n){let e=this.cache;e[0]!==n&&(t.uniform1f(this.addr,n),e[0]=n)}function gu(t,n){let e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y)&&(t.uniform2f(this.addr,n.x,n.y),e[0]=n.x,e[1]=n.y);else{if(be(e,n))return;t.uniform2fv(this.addr,n),we(e,n)}}function _u(t,n){let e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z)&&(t.uniform3f(this.addr,n.x,n.y,n.z),e[0]=n.x,e[1]=n.y,e[2]=n.z);else if(n.r!==void 0)(e[0]!==n.r||e[1]!==n.g||e[2]!==n.b)&&(t.uniform3f(this.addr,n.r,n.g,n.b),e[0]=n.r,e[1]=n.g,e[2]=n.b);else{if(be(e,n))return;t.uniform3fv(this.addr,n),we(e,n)}}function xu(t,n){let e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z||e[3]!==n.w)&&(t.uniform4f(this.addr,n.x,n.y,n.z,n.w),e[0]=n.x,e[1]=n.y,e[2]=n.z,e[3]=n.w);else{if(be(e,n))return;t.uniform4fv(this.addr,n),we(e,n)}}function Su(t,n){let e=this.cache,i=n.elements;if(i===void 0){if(be(e,n))return;t.uniformMatrix2fv(this.addr,!1,n),we(e,n)}else{if(be(e,i))return;Zr.set(i),t.uniformMatrix2fv(this.addr,!1,Zr),we(e,i)}}function Tu(t,n){let e=this.cache,i=n.elements;if(i===void 0){if(be(e,n))return;t.uniformMatrix3fv(this.addr,!1,n),we(e,n)}else{if(be(e,i))return;Kr.set(i),t.uniformMatrix3fv(this.addr,!1,Kr),we(e,i)}}function bu(t,n){let e=this.cache,i=n.elements;if(i===void 0){if(be(e,n))return;t.uniformMatrix4fv(this.addr,!1,n),we(e,n)}else{if(be(e,i))return;Yr.set(i),t.uniformMatrix4fv(this.addr,!1,Yr),we(e,i)}}function wu(t,n){let e=this.cache;e[0]!==n&&(t.uniform1i(this.addr,n),e[0]=n)}function Eu(t,n){let e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y)&&(t.uniform2i(this.addr,n.x,n.y),e[0]=n.x,e[1]=n.y);else{if(be(e,n))return;t.uniform2iv(this.addr,n),we(e,n)}}function Mu(t,n){let e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z)&&(t.uniform3i(this.addr,n.x,n.y,n.z),e[0]=n.x,e[1]=n.y,e[2]=n.z);else{if(be(e,n))return;t.uniform3iv(this.addr,n),we(e,n)}}function yu(t,n){let e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z||e[3]!==n.w)&&(t.uniform4i(this.addr,n.x,n.y,n.z,n.w),e[0]=n.x,e[1]=n.y,e[2]=n.z,e[3]=n.w);else{if(be(e,n))return;t.uniform4iv(this.addr,n),we(e,n)}}function Cu(t,n){let e=this.cache;e[0]!==n&&(t.uniform1ui(this.addr,n),e[0]=n)}function Ru(t,n){let e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y)&&(t.uniform2ui(this.addr,n.x,n.y),e[0]=n.x,e[1]=n.y);else{if(be(e,n))return;t.uniform2uiv(this.addr,n),we(e,n)}}function Au(t,n){let e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z)&&(t.uniform3ui(this.addr,n.x,n.y,n.z),e[0]=n.x,e[1]=n.y,e[2]=n.z);else{if(be(e,n))return;t.uniform3uiv(this.addr,n),we(e,n)}}function Pu(t,n){let e=this.cache;if(n.x!==void 0)(e[0]!==n.x||e[1]!==n.y||e[2]!==n.z||e[3]!==n.w)&&(t.uniform4ui(this.addr,n.x,n.y,n.z,n.w),e[0]=n.x,e[1]=n.y,e[2]=n.z,e[3]=n.w);else{if(be(e,n))return;t.uniform4uiv(this.addr,n),we(e,n)}}function Du(t,n,e){let i,a=this.cache,r=e.allocateTextureUnit();a[0]!==r&&(t.uniform1i(this.addr,r),a[0]=r),this.type===t.SAMPLER_2D_SHADOW?(ga.compareFunction=e.isReversedDepthBuffer()?Aa:Pa,i=ga):i=rs,e.setTexture2D(n||i,r)}function Lu(t,n,e){let i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),e.setTexture3D(n||ss,a)}function Uu(t,n,e){let i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),e.setTextureCube(n||ls,a)}function Nu(t,n,e){let i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),e.setTexture2DArray(n||os,a)}function Iu(t,n){t.uniform1fv(this.addr,n)}function Ou(t,n){let e=Qn(n,this.size,2);t.uniform2fv(this.addr,e)}function Fu(t,n){let e=Qn(n,this.size,3);t.uniform3fv(this.addr,e)}function zu(t,n){let e=Qn(n,this.size,4);t.uniform4fv(this.addr,e)}function Bu(t,n){let e=Qn(n,this.size,4);t.uniformMatrix2fv(this.addr,!1,e)}function Vu(t,n){let e=Qn(n,this.size,9);t.uniformMatrix3fv(this.addr,!1,e)}function Gu(t,n){let e=Qn(n,this.size,16);t.uniformMatrix4fv(this.addr,!1,e)}function Hu(t,n){t.uniform1iv(this.addr,n)}function ku(t,n){t.uniform2iv(this.addr,n)}function Wu(t,n){t.uniform3iv(this.addr,n)}function $u(t,n){t.uniform4iv(this.addr,n)}function Xu(t,n){t.uniform1uiv(this.addr,n)}function ju(t,n){t.uniform2uiv(this.addr,n)}function qu(t,n){t.uniform3uiv(this.addr,n)}function Yu(t,n){t.uniform4uiv(this.addr,n)}function Ku(t,n,e){let i,a=this.cache,r=n.length,o=Hi(e,r);be(a,o)||(t.uniform1iv(this.addr,o),we(a,o)),i=this.type===t.SAMPLER_2D_SHADOW?ga:rs;for(let l=0;l!==r;++l)e.setTexture2D(n[l]||i,o[l])}function Zu(t,n,e){let i=this.cache,a=n.length,r=Hi(e,a);be(i,r)||(t.uniform1iv(this.addr,r),we(i,r));for(let o=0;o!==a;++o)e.setTexture3D(n[o]||ss,r[o])}function Ju(t,n,e){let i=this.cache,a=n.length,r=Hi(e,a);be(i,r)||(t.uniform1iv(this.addr,r),we(i,r));for(let o=0;o!==a;++o)e.setTextureCube(n[o]||ls,r[o])}function Qu(t,n,e){let i=this.cache,a=n.length,r=Hi(e,a);be(i,r)||(t.uniform1iv(this.addr,r),we(i,r));for(let o=0;o!==a;++o)e.setTexture2DArray(n[o]||os,r[o])}var td=class{constructor(t,n,e){this.id=t,this.addr=e,this.cache=[],this.type=n.type,this.setValue=(function(i){switch(i){case 5126:return vu;case 35664:return gu;case 35665:return _u;case 35666:return xu;case 35674:return Su;case 35675:return Tu;case 35676:return bu;case 5124:case 35670:return wu;case 35667:case 35671:return Eu;case 35668:case 35672:return Mu;case 35669:case 35673:return yu;case 5125:return Cu;case 36294:return Ru;case 36295:return Au;case 36296:return Pu;case 35678:case 36198:case 36298:case 36306:case 35682:return Du;case 35679:case 36299:case 36307:return Lu;case 35680:case 36300:case 36308:case 36293:return Uu;case 36289:case 36303:case 36311:case 36292:return Nu}})(n.type)}},ed=class{constructor(t,n,e){this.id=t,this.addr=e,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=(function(i){switch(i){case 5126:return Iu;case 35664:return Ou;case 35665:return Fu;case 35666:return zu;case 35674:return Bu;case 35675:return Vu;case 35676:return Gu;case 5124:case 35670:return Hu;case 35667:case 35671:return ku;case 35668:case 35672:return Wu;case 35669:case 35673:return $u;case 5125:return Xu;case 36294:return ju;case 36295:return qu;case 36296:return Yu;case 35678:case 36198:case 36298:case 36306:case 35682:return Ku;case 35679:case 36299:case 36307:return Zu;case 35680:case 36300:case 36308:case 36293:return Ju;case 36289:case 36303:case 36311:case 36292:return Qu}})(n.type)}},nd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,e){if(n===void 0)return;let i=this.seq;for(let a=0,r=i.length;a!==r;++a){let o=i[a];o.setValue(t,n[o.id],e)}}},ra=/(\w+)(\])?(\[|\.)?/g;function Jr(t,n){t.seq.push(n),t.map[n.id]=n}function id(t,n,e){let i=t.name,a=i.length;for(ra.lastIndex=0;;){let r=ra.exec(i),o=ra.lastIndex,l=r[1],c=r[2]==="]",u=r[3];if(c&&(l|=0),u===void 0||u==="["&&o+2===a){Jr(e,u===void 0?new td(l,t,n):new ed(l,t,n));break}{let s=e.map[l];s===void 0&&(s=new nd(l),Jr(e,s)),e=s}}}var Pi=class{constructor(t,n){this.seq=[],this.map={};let e=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<e;++r){let o=t.getActiveUniform(n,r);id(o,t.getUniformLocation(n,o.name),this)}let i=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(t,n,e,i){let a=this.map[n];a!==void 0&&a.setValue(t,e,i)}setOptional(t,n,e){let i=n[e];i!==void 0&&this.setValue(t,e,i)}static upload(t,n,e,i){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=e[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,n){let e=[];for(let i=0,a=t.length;i!==a;++i){let r=t[i];r.id in n&&e.push(r)}return e}};function Qr(t,n,e){let i=t.createShader(n);return t.shaderSource(i,e),t.compileShader(i),i}var ad=0,to=new Pt;function eo(t,n,e){let i=t.getShaderParameter(n,t.COMPILE_STATUS),a=(t.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+(function(l,c){let u=l.split(`
`),s=[],h=Math.max(c-6,0),S=Math.min(c+6,u.length);for(let g=h;g<S;g++){let T=g+1;s.push(`${T===c?">":" "} ${T}: ${u[g]}`)}return s.join(`
`)})(t.getShaderSource(n),o)}return a}function rd(t,n){let e=(function(i){ce._getMatrix(to,ce.workingColorSpace,i);let a=`mat3( ${to.elements.map(r=>r.toFixed(4))} )`;switch(ce.getTransfer(i)){case $o:return[a,"LinearTransferOETF"];case Qt:return[a,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[a,"LinearTransferOETF"]}})(n);return[`vec4 ${t}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var od={[Jo]:"Linear",[Zo]:"Reinhard",[Ko]:"Cineon",[Yo]:"ACESFilmic",[qo]:"AgX",[jo]:"Neutral",[Xo]:"Custom"};function sd(t,n){let e=od[n];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ci=new Mt;function ni(t){return t!==""}function no(t,n){let e=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function io(t,n){return t.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var ld=/^[ \t]*#include +<([\w\d./]+)>/gm;function _a(t){return t.replace(ld,ud)}var cd=new Map;function ud(t,n){let e=ft[n];if(e===void 0){let i=cd.get(n);if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");e=ft[i],ie('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i)}return _a(e)}var dd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ao(t){return t.replace(dd,fd)}function fd(t,n,e,i){let a="";for(let r=parseInt(n);r<parseInt(e);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function ro(t){let n=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?n+=`
#define HIGH_PRECISION`:t.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}var pd={[li]:"SHADOWMAP_TYPE_PCF",[ri]:"SHADOWMAP_TYPE_VSM"},hd={[Ii]:"ENVMAP_TYPE_CUBE",[pi]:"ENVMAP_TYPE_CUBE",[Gi]:"ENVMAP_TYPE_CUBE_UV"},md={[pi]:"ENVMAP_MODE_REFRACTION"},vd={[gc]:"ENVMAP_BLENDING_MULTIPLY",[vc]:"ENVMAP_BLENDING_MIX",[mc]:"ENVMAP_BLENDING_ADD"};function gd(t,n,e,i){let a,r,o=t.getContext(),l=e.defines,c=e.vertexShader,u=e.fragmentShader,s=(function(K){return pd[K.shadowMapType]||"SHADOWMAP_TYPE_BASIC"})(e),h=(function(K){return K.envMap===!1?"ENVMAP_TYPE_CUBE":hd[K.envMapMode]||"ENVMAP_TYPE_CUBE"})(e),S=(function(K){return K.envMap===!1?"ENVMAP_MODE_REFLECTION":md[K.envMapMode]||"ENVMAP_MODE_REFLECTION"})(e),g=(function(K){return K.envMap===!1?"ENVMAP_BLENDING_NONE":vd[K.combine]||"ENVMAP_BLENDING_NONE"})(e),T=(function(K){let nt=K.envMapCubeUVHeight;if(nt===null)return null;let at=Math.log2(nt)-2,k=1/nt;return{texelWidth:1/(3*Math.max(Math.pow(2,at),112)),texelHeight:k,maxMip:at}})(e),d=(function(K){return[K.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",K.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ni).join(`
`)})(e),w=(function(K){let nt=[];for(let at in K){let k=K[at];k!==!1&&nt.push("#define "+at+" "+k)}return nt.join(`
`)})(l),f=o.createProgram(),_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(a=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w].filter(ni).join(`
`),a.length>0&&(a+=`
`),r=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w].filter(ni).join(`
`),r.length>0&&(r+=`
`)):(a=[ro(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+S:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+s:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ni).join(`
`),r=[ro(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,w,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+S:"",e.envMap?"#define "+g:"",T?"#define CUBEUV_TEXEL_WIDTH "+T.texelWidth:"",T?"#define CUBEUV_TEXEL_HEIGHT "+T.texelHeight:"",T?"#define CUBEUV_MAX_MIP "+T.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+s:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mn?"#define TONE_MAPPING":"",e.toneMapping!==mn?ft.tonemapping_pars_fragment:"",e.toneMapping!==mn?sd("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,rd("linearToOutputTexel",e.outputColorSpace),(ce.getLuminanceCoefficients(Ci),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Ci.x.toFixed(4)}, ${Ci.y.toFixed(4)}, ${Ci.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ni).join(`
`)),c=_a(c),c=no(c,e),c=io(c,e),u=_a(u),u=no(u,e),u=io(u,e),c=ao(c),u=ao(u),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,a=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+a,r=["#define varying in",e.glslVersion===Vr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+r);let U,D,L=_+a+c,E=_+r+u,O=Qr(o,o.VERTEX_SHADER,L),Z=Qr(o,o.FRAGMENT_SHADER,E);function P(K){if(t.debug.checkShaderErrors){let nt=o.getProgramInfoLog(f)||"",at=o.getShaderInfoLog(O)||"",k=o.getShaderInfoLog(Z)||"",j=nt.trim(),W=at.trim(),N=k.trim(),dt=!0,yt=!0;if(o.getProgramParameter(f,o.LINK_STATUS)===!1)if(dt=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(o,f,O,Z);else{let Kt=eo(o,O,"vertex"),Ft=eo(o,Z,"fragment");oe("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(f,o.VALIDATE_STATUS)+`

Material Name: `+K.name+`
Material Type: `+K.type+`

Program Info Log: `+j+`
`+Kt+`
`+Ft)}else j!==""?ie("WebGLProgram: Program Info Log:",j):(W===""||N==="")&&(yt=!1);yt&&(K.diagnostics={runnable:dt,programLog:j,vertexShader:{log:W,prefix:a},fragmentShader:{log:N,prefix:r}})}o.deleteShader(O),o.deleteShader(Z),U=new Pi(o,f),D=(function(nt,at){let k={},j=nt.getProgramParameter(at,nt.ACTIVE_ATTRIBUTES);for(let W=0;W<j;W++){let N=nt.getActiveAttrib(at,W),dt=N.name,yt=1;N.type===nt.FLOAT_MAT2&&(yt=2),N.type===nt.FLOAT_MAT3&&(yt=3),N.type===nt.FLOAT_MAT4&&(yt=4),k[dt]={type:N.type,location:nt.getAttribLocation(at,dt),locationSize:yt}}return k})(o,f)}o.attachShader(f,O),o.attachShader(f,Z),e.index0AttributeName!==void 0?o.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&o.bindAttribLocation(f,0,"position"),o.linkProgram(f),this.getUniforms=function(){return U===void 0&&P(this),U},this.getAttributes=function(){return D===void 0&&P(this),D};let $=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=o.getProgramParameter(f,37297)),$},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ad++,this.cacheKey=n,this.usedTimes=1,this.program=f,this.vertexShader=O,this.fragmentShader=Z,this}var _d=0,xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,e){let i=this._getShaderCacheForMaterial(t);return i.has(n)===!1&&(i.add(n),n.usedTimes++),i.has(e)===!1&&(i.add(e),e.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let e of n)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,e=n.get(t);return e===void 0&&(e=new Set,n.set(t,e)),e}_getShaderStage(t){let n=this.shaderCache,e=n.get(t);return e===void 0&&(e=new Sd(t),n.set(t,e)),e}},Sd=class{constructor(t){this.id=_d++,this.code=t,this.usedTimes=0}};function Td(t){return t===Xn||t===da||t===fa}function bd(t,n,e,i,a,r){let o=new jl,l=new xd,c=new Set,u=[],s=new Map,h=i.logarithmicDepthBuffer,S=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(d){return c.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,w,f,_,U,D){let L=_.fog,E=U.geometry,O=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?_.environment:null,Z=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,P=n.get(d.envMap||O,Z),$=P&&P.mapping===Gi?P.image.height:null,K=g[d.type];d.precision!==null&&(S=i.getMaxPrecision(d.precision),S!==d.precision&&ie("WebGLProgram.getParameters:",d.precision,"not supported, using",S,"instead."));let nt,at,k,j,W=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,N=W!==void 0?W.length:0,dt=0;if(E.morphAttributes.position!==void 0&&(dt=1),E.morphAttributes.normal!==void 0&&(dt=2),E.morphAttributes.color!==void 0&&(dt=3),K){let Ve=en[K];nt=Ve.vertexShader,at=Ve.fragmentShader}else{nt=d.vertexShader,at=d.fragmentShader;let Ve=l.getVertexShaderStage(d),gn=l.getFragmentShaderStage(d);l.update(d,Ve,gn),k=Ve.id,j=gn.id}let yt=t.getRenderTarget(),Kt=t.state.buffers.depth.getReversed(),Ft=U.isInstancedMesh===!0,Ct=U.isBatchedMesh===!0,re=!!d.map,de=!!d.matcap,mt=!!P,Nt=!!d.aoMap,Zt=!!d.lightMap,$t=!!d.bumpMap&&d.wireframe===!1,b=!!d.normalMap,v=!!d.displacementMap,y=!!d.emissiveMap,V=!!d.metalnessMap,m=!!d.roughnessMap,R=d.anisotropy>0,A=d.clearcoat>0,x=d.dispersion>0,B=d.iridescence>0,z=d.sheen>0,it=d.transmission>0,J=R&&!!d.anisotropyMap,wt=A&&!!d.clearcoatMap,lt=A&&!!d.clearcoatNormalMap,ht=A&&!!d.clearcoatRoughnessMap,q=B&&!!d.iridescenceMap,Xt=B&&!!d.iridescenceThicknessMap,H=z&&!!d.sheenColorMap,et=z&&!!d.sheenRoughnessMap,Dt=!!d.specularMap,Gt=!!d.specularColorMap,fe=!!d.specularIntensityMap,pe=it&&!!d.transmissionMap,Ee=it&&!!d.thicknessMap,vt=!!d.gradientMap,Ht=!!d.alphaMap,At=d.alphaTest>0,te=!!d.alphaHash,ee=!!d.extensions,me=mn;d.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(me=t.toneMapping);let Ge={shaderID:K,shaderType:d.type,shaderName:d.name,vertexShader:nt,fragmentShader:at,defines:d.defines,customVertexShaderID:k,customFragmentShaderID:j,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:S,batching:Ct,batchingColor:Ct&&U._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&U.instanceColor!==null,instancingMorph:Ft&&U.morphTexture!==null,outputColorSpace:yt===null?t.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:re,matcap:de,envMap:mt,envMapMode:mt&&P.mapping,envMapCubeUVHeight:$,aoMap:Nt,lightMap:Zt,bumpMap:$t,normalMap:b,displacementMap:v,emissiveMap:y,normalMapObjectSpace:b&&d.normalMapType===ql,normalMapTangentSpace:b&&d.normalMapType===Nr,packedNormalMap:b&&d.normalMapType===Nr&&Td(d.normalMap.format),metalnessMap:V,roughnessMap:m,anisotropy:R,anisotropyMap:J,clearcoat:A,clearcoatMap:wt,clearcoatNormalMap:lt,clearcoatRoughnessMap:ht,dispersion:x,iridescence:B,iridescenceMap:q,iridescenceThicknessMap:Xt,sheen:z,sheenColorMap:H,sheenRoughnessMap:et,specularMap:Dt,specularColorMap:Gt,specularIntensityMap:fe,transmission:it,transmissionMap:pe,thicknessMap:Ee,gradientMap:vt,opaque:d.transparent===!1&&d.blending===Ai&&d.alphaToCoverage===!1,alphaMap:Ht,alphaTest:At,alphaHash:te,combine:d.combine,mapUv:re&&T(d.map.channel),aoMapUv:Nt&&T(d.aoMap.channel),lightMapUv:Zt&&T(d.lightMap.channel),bumpMapUv:$t&&T(d.bumpMap.channel),normalMapUv:b&&T(d.normalMap.channel),displacementMapUv:v&&T(d.displacementMap.channel),emissiveMapUv:y&&T(d.emissiveMap.channel),metalnessMapUv:V&&T(d.metalnessMap.channel),roughnessMapUv:m&&T(d.roughnessMap.channel),anisotropyMapUv:J&&T(d.anisotropyMap.channel),clearcoatMapUv:wt&&T(d.clearcoatMap.channel),clearcoatNormalMapUv:lt&&T(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&T(d.clearcoatRoughnessMap.channel),iridescenceMapUv:q&&T(d.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&T(d.iridescenceThicknessMap.channel),sheenColorMapUv:H&&T(d.sheenColorMap.channel),sheenRoughnessMapUv:et&&T(d.sheenRoughnessMap.channel),specularMapUv:Dt&&T(d.specularMap.channel),specularColorMapUv:Gt&&T(d.specularColorMap.channel),specularIntensityMapUv:fe&&T(d.specularIntensityMap.channel),transmissionMapUv:pe&&T(d.transmissionMap.channel),thicknessMapUv:Ee&&T(d.thicknessMap.channel),alphaMapUv:Ht&&T(d.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(b||R),vertexNormals:!!E.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!E.attributes.uv&&(re||Ht),fog:!!L,useFog:d.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||E.attributes.normal===void 0&&b===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Kt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:dt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:t.shadowMap.enabled&&f.length>0,shadowMapType:t.shadowMap.type,toneMapping:me,decodeVideoTexture:re&&d.map.isVideoTexture===!0&&ce.getTransfer(d.map.colorSpace)===Qt,decodeVideoTextureEmissive:y&&d.emissiveMap.isVideoTexture===!0&&ce.getTransfer(d.emissiveMap.colorSpace)===Qt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===rn,flipSided:d.side===We,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:ee&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&d.extensions.multiDraw===!0||Ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge},getProgramCacheKey:function(d){let w=[];if(d.shaderID?w.push(d.shaderID):(w.push(d.customVertexShaderID),w.push(d.customFragmentShaderID)),d.defines!==void 0)for(let f in d.defines)w.push(f),w.push(d.defines[f]);return d.isRawShaderMaterial===!1&&((function(f,_){f.push(_.precision),f.push(_.outputColorSpace),f.push(_.envMapMode),f.push(_.envMapCubeUVHeight),f.push(_.mapUv),f.push(_.alphaMapUv),f.push(_.lightMapUv),f.push(_.aoMapUv),f.push(_.bumpMapUv),f.push(_.normalMapUv),f.push(_.displacementMapUv),f.push(_.emissiveMapUv),f.push(_.metalnessMapUv),f.push(_.roughnessMapUv),f.push(_.anisotropyMapUv),f.push(_.clearcoatMapUv),f.push(_.clearcoatNormalMapUv),f.push(_.clearcoatRoughnessMapUv),f.push(_.iridescenceMapUv),f.push(_.iridescenceThicknessMapUv),f.push(_.sheenColorMapUv),f.push(_.sheenRoughnessMapUv),f.push(_.specularMapUv),f.push(_.specularColorMapUv),f.push(_.specularIntensityMapUv),f.push(_.transmissionMapUv),f.push(_.thicknessMapUv),f.push(_.combine),f.push(_.fogExp2),f.push(_.sizeAttenuation),f.push(_.morphTargetsCount),f.push(_.morphAttributeCount),f.push(_.numDirLights),f.push(_.numPointLights),f.push(_.numSpotLights),f.push(_.numSpotLightMaps),f.push(_.numHemiLights),f.push(_.numRectAreaLights),f.push(_.numDirLightShadows),f.push(_.numPointLightShadows),f.push(_.numSpotLightShadows),f.push(_.numSpotLightShadowsWithMaps),f.push(_.numLightProbes),f.push(_.shadowMapType),f.push(_.toneMapping),f.push(_.numClippingPlanes),f.push(_.numClipIntersection),f.push(_.depthPacking)})(w,d),(function(f,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),f.push(o.mask)})(w,d),w.push(t.outputColorSpace)),w.push(d.customProgramCacheKey),w.join()},getUniforms:function(d){let w,f=g[d.type];if(f){let _=en[f];w=Jn.clone(_.uniforms)}else w=d.uniforms;return w},acquireProgram:function(d,w){let f=s.get(w);return f!==void 0?++f.usedTimes:(f=new gd(t,w,d,a),u.push(f),s.set(w,f)),f},releaseProgram:function(d){if(--d.usedTimes===0){let w=u.indexOf(d);u[w]=u[u.length-1],u.pop(),s.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){l.remove(d)},programs:u,dispose:function(){l.dispose()}}}function wd(){let t=new WeakMap;return{has:function(n){return t.has(n)},get:function(n){let e=t.get(n);return e===void 0&&(e={},t.set(n,e)),e},remove:function(n){t.delete(n)},update:function(n,e,i){t.get(n)[e]=i},dispose:function(){t=new WeakMap}}}function Ed(t,n){return t.groupOrder!==n.groupOrder?t.groupOrder-n.groupOrder:t.renderOrder!==n.renderOrder?t.renderOrder-n.renderOrder:t.material.id!==n.material.id?t.material.id-n.material.id:t.materialVariant!==n.materialVariant?t.materialVariant-n.materialVariant:t.z!==n.z?t.z-n.z:t.id-n.id}function oo(t,n){return t.groupOrder!==n.groupOrder?t.groupOrder-n.groupOrder:t.renderOrder!==n.renderOrder?t.renderOrder-n.renderOrder:t.z!==n.z?n.z-t.z:t.id-n.id}function so(){let t=[],n=0,e=[],i=[],a=[];function r(l){let c=0;return l.isInstancedMesh&&(c+=2),l.isSkinnedMesh&&(c+=1),c}function o(l,c,u,s,h,S){let g=t[n];return g===void 0?(g={id:l.id,object:l,geometry:c,material:u,materialVariant:r(l),groupOrder:s,renderOrder:l.renderOrder,z:h,group:S},t[n]=g):(g.id=l.id,g.object=l,g.geometry=c,g.material=u,g.materialVariant=r(l),g.groupOrder=s,g.renderOrder=l.renderOrder,g.z=h,g.group=S),n++,g}return{opaque:e,transmissive:i,transparent:a,init:function(){n=0,e.length=0,i.length=0,a.length=0},push:function(l,c,u,s,h,S){let g=o(l,c,u,s,h,S);u.transmission>0?i.push(g):u.transparent===!0?a.push(g):e.push(g)},unshift:function(l,c,u,s,h,S){let g=o(l,c,u,s,h,S);u.transmission>0?i.unshift(g):u.transparent===!0?a.unshift(g):e.unshift(g)},finish:function(){for(let l=n,c=t.length;l<c;l++){let u=t[l];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}},sort:function(l,c,u){e.length>1&&e.sort(l||Ed),i.length>1&&i.sort(c||oo),a.length>1&&a.sort(c||oo),u&&(e.reverse(),i.reverse(),a.reverse())}}}function Md(){let t=new WeakMap;return{get:function(n,e){let i,a=t.get(n);return a===void 0?(i=new so,t.set(n,[i])):e>=a.length?(i=new so,a.push(i)):i=a[e],i},dispose:function(){t=new WeakMap}}}function yd(){let t={};return{get:function(n){if(t[n.id]!==void 0)return t[n.id];let e;switch(n.type){case"DirectionalLight":e={direction:new Mt,color:new se};break;case"SpotLight":e={position:new Mt,direction:new Mt,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Mt,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Mt,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new Mt,halfWidth:new Mt,halfHeight:new Mt}}return t[n.id]=e,e}}}var Cd=0;function Rd(t,n){return(n.castShadow?2:0)-(t.castShadow?2:0)+(n.map?1:0)-(t.map?1:0)}function Ad(t){let n=new yd,e=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let u;switch(c.type){case"DirectionalLight":case"SpotLight":u={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":u={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=u,u}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Mt);let a=new Mt,r=new En,o=new En;return{setup:function(l){let c=0,u=0,s=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let h=0,S=0,g=0,T=0,d=0,w=0,f=0,_=0,U=0,D=0,L=0;l.sort(Rd);for(let O=0,Z=l.length;O<Z;O++){let P=l[O],$=P.color,K=P.intensity,nt=P.distance,at=null;if(P.shadow&&P.shadow.map&&(at=P.shadow.map.texture.format===Xn?P.shadow.map.texture:P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=$.r*K,u+=$.g*K,s+=$.b*K;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],K);L++}else if(P.isDirectionalLight){let k=n.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,W=e.get(P);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.directionalShadow[h]=W,i.directionalShadowMap[h]=at,i.directionalShadowMatrix[h]=P.shadow.matrix,w++}i.directional[h]=k,h++}else if(P.isSpotLight){let k=n.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy($).multiplyScalar(K),k.distance=nt,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[g]=k;let j=P.shadow;if(P.map&&(i.spotLightMap[U]=P.map,U++,j.updateMatrices(P),P.castShadow&&D++),i.spotLightMatrix[g]=j.matrix,P.castShadow){let W=e.get(P);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.spotShadow[g]=W,i.spotShadowMap[g]=at,_++}g++}else if(P.isRectAreaLight){let k=n.get(P);k.color.copy($).multiplyScalar(K),k.halfWidth.set(.5*P.width,0,0),k.halfHeight.set(0,.5*P.height,0),i.rectArea[T]=k,T++}else if(P.isPointLight){let k=n.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let j=P.shadow,W=e.get(P);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,i.pointShadow[S]=W,i.pointShadowMap[S]=at,i.pointShadowMatrix[S]=P.shadow.matrix,f++}i.point[S]=k,S++}else if(P.isHemisphereLight){let k=n.get(P);k.skyColor.copy(P.color).multiplyScalar(K),k.groundColor.copy(P.groundColor).multiplyScalar(K),i.hemi[d]=k,d++}}T>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Q.LTC_FLOAT_1,i.rectAreaLTC2=Q.LTC_FLOAT_2):(i.rectAreaLTC1=Q.LTC_HALF_1,i.rectAreaLTC2=Q.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=s;let E=i.hash;(E.directionalLength!==h||E.pointLength!==S||E.spotLength!==g||E.rectAreaLength!==T||E.hemiLength!==d||E.numDirectionalShadows!==w||E.numPointShadows!==f||E.numSpotShadows!==_||E.numSpotMaps!==U||E.numLightProbes!==L)&&(i.directional.length=h,i.spot.length=g,i.rectArea.length=T,i.point.length=S,i.hemi.length=d,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=f,i.pointShadowMap.length=f,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=f,i.spotLightMatrix.length=_+U-D,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=L,E.directionalLength=h,E.pointLength=S,E.spotLength=g,E.rectAreaLength=T,E.hemiLength=d,E.numDirectionalShadows=w,E.numPointShadows=f,E.numSpotShadows=_,E.numSpotMaps=U,E.numLightProbes=L,i.version=Cd++)},setupView:function(l,c){let u=0,s=0,h=0,S=0,g=0,T=c.matrixWorldInverse;for(let d=0,w=l.length;d<w;d++){let f=l[d];if(f.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(T),u++}else if(f.isSpotLight){let _=i.spot[h];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(T),_.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(T),h++}else if(f.isRectAreaLight){let _=i.rectArea[S];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(T),o.identity(),r.copy(f.matrixWorld),r.premultiply(T),o.extractRotation(r),_.halfWidth.set(.5*f.width,0,0),_.halfHeight.set(0,.5*f.height,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),S++}else if(f.isPointLight){let _=i.point[s];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(T),s++}else if(f.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(f.matrixWorld),_.direction.transformDirection(T),g++}}},state:i}}function lo(t){let n=new Ad(t),e=[],i=[],a=[],r={lightsArray:e,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:function(o){r.camera=o,e.length=0,i.length=0,a.length=0},state:r,setupLights:function(){n.setup(e)},setupLightsView:function(o){n.setupView(e,o)},pushLight:function(o){e.push(o)},pushShadow:function(o){i.push(o)},pushLightProbeGrid:function(o){a.push(o)}}}function Pd(t){let n=new WeakMap;return{get:function(e,i=0){let a,r=n.get(e);return r===void 0?(a=new lo(t),n.set(e,[a])):i>=r.length?(a=new lo(t),r.push(a)):a=r[i],a},dispose:function(){n=new WeakMap}}}var Dd=[new Mt(1,0,0),new Mt(-1,0,0),new Mt(0,1,0),new Mt(0,-1,0),new Mt(0,0,1),new Mt(0,0,-1)],Ld=[new Mt(0,-1,0),new Mt(0,-1,0),new Mt(0,0,1),new Mt(0,0,-1),new Mt(0,-1,0),new Mt(0,-1,0)],co=new En,ii=new Mt,oa=new Mt;function Ud(t,n,e){let i=new Uo,a=new _t,r=new _t,o=new ae,l=new Kl,c=new Zl,u={},s=e.maxTextureSize,h={[ui]:We,[We]:ui,[rn]:rn},S=new _e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`}),g=S.clone();g.defines.HORIZONTAL_PASS=1;let T=new Ra;T.setAttribute("position",new Jl(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let d=new jn(T,S),w=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=li;let f=this.type;function _(E,O){let Z=n.update(d);S.defines.VSM_SAMPLES!==E.blurSamples&&(S.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,S.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new le(a.x,a.y,{format:Xn,type:Ye})),S.uniforms.shadow_pass.value=E.map.depthTexture,S.uniforms.resolution.value=E.mapSize,S.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(O,null,Z,S,d,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value=E.mapSize,g.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(O,null,Z,g,d,null)}function U(E,O,Z,P){let $=null,K=Z.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(K!==void 0)$=K;else if($=Z.isPointLight===!0?c:l,t.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){let nt=$.uuid,at=O.uuid,k=u[nt];k===void 0&&(k={},u[nt]=k);let j=k[at];j===void 0&&(j=$.clone(),k[at]=j,O.addEventListener("dispose",L)),$=j}return $.visible=O.visible,$.wireframe=O.wireframe,$.side=P===ri?O.shadowSide!==null?O.shadowSide:O.side:O.shadowSide!==null?O.shadowSide:h[O.side],$.alphaMap=O.alphaMap,$.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,$.map=O.map,$.clipShadows=O.clipShadows,$.clippingPlanes=O.clippingPlanes,$.clipIntersection=O.clipIntersection,$.displacementMap=O.displacementMap,$.displacementScale=O.displacementScale,$.displacementBias=O.displacementBias,$.wireframeLinewidth=O.wireframeLinewidth,$.linewidth=O.linewidth,Z.isPointLight===!0&&$.isMeshDistanceMaterial===!0&&(t.properties.get($).light=Z),$}function D(E,O,Z,P,$){if(E.visible===!1)return;if(E.layers.test(O.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&$===ri)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld);let nt=n.update(E),at=E.material;if(Array.isArray(at)){let k=nt.groups;for(let j=0,W=k.length;j<W;j++){let N=k[j],dt=at[N.materialIndex];if(dt&&dt.visible){let yt=U(E,dt,P,$);E.onBeforeShadow(t,E,O,Z,nt,yt,N),t.renderBufferDirect(Z,null,nt,yt,E,N),E.onAfterShadow(t,E,O,Z,nt,yt,N)}}}else if(at.visible){let k=U(E,at,P,$);E.onBeforeShadow(t,E,O,Z,nt,k,null),t.renderBufferDirect(Z,null,nt,k,E,null),E.onAfterShadow(t,E,O,Z,nt,k,null)}}let K=E.children;for(let nt=0,at=K.length;nt<at;nt++)D(K[nt],O,Z,P,$)}function L(E){E.target.removeEventListener("dispose",L);for(let O in u){let Z=u[O],P=E.target.uuid;P in Z&&(Z[P].dispose(),delete Z[P])}}this.render=function(E,O,Z){if(w.enabled===!1||w.autoUpdate===!1&&w.needsUpdate===!1||E.length===0)return;this.type===Ql&&(ie("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=li);let P=t.getRenderTarget(),$=t.getActiveCubeFace(),K=t.getActiveMipmapLevel(),nt=t.state;nt.setBlending(wn),nt.buffers.depth.getReversed()===!0?nt.buffers.color.setClear(0,0,0,0):nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);let at=f!==this.type;at&&O.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(j=>j.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,j=E.length;k<j;k++){let W=E[k],N=W.shadow;if(N===void 0){ie("WebGLShadowMap:",W,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;a.copy(N.mapSize);let dt=N.getFrameExtents();a.multiply(dt),r.copy(N.mapSize),(a.x>s||a.y>s)&&(a.x>s&&(r.x=Math.floor(s/dt.x),a.x=r.x*dt.x,N.mapSize.x=r.x),a.y>s&&(r.y=Math.floor(s/dt.y),a.y=r.y*dt.y,N.mapSize.y=r.y));let yt=t.state.buffers.depth.getReversed();if(N.camera._reversedDepth=yt,N.map===null||at===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===ri){if(W.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new le(a.x,a.y,{format:Xn,type:Ye,minFilter:jt,magFilter:jt,generateMipmaps:!1}),N.map.texture.name=W.name+".shadowMap",N.map.depthTexture=new vn(a.x,a.y,ze),N.map.depthTexture.name=W.name+".shadowMapDepth",N.map.depthTexture.format=fi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Te,N.map.depthTexture.magFilter=Te}else W.isPointLight?(N.map=new as(a.x),N.map.depthTexture=new tc(a.x,Dn)):(N.map=new le(a.x,a.y),N.map.depthTexture=new vn(a.x,a.y,Dn)),N.map.depthTexture.name=W.name+".shadowMap",N.map.depthTexture.format=fi,this.type===li?(N.map.depthTexture.compareFunction=yt?Aa:Pa,N.map.depthTexture.minFilter=jt,N.map.depthTexture.magFilter=jt):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Te,N.map.depthTexture.magFilter=Te);N.camera.updateProjectionMatrix()}let Kt=N.map.isWebGLCubeRenderTarget?6:1;for(let Ft=0;Ft<Kt;Ft++){if(N.map.isWebGLCubeRenderTarget)t.setRenderTarget(N.map,Ft),t.clear();else{Ft===0&&(t.setRenderTarget(N.map),t.clear());let Ct=N.getViewport(Ft);o.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),nt.viewport(o)}if(W.isPointLight){let Ct=N.camera,re=N.matrix,de=W.distance||Ct.far;de!==Ct.far&&(Ct.far=de,Ct.updateProjectionMatrix()),ii.setFromMatrixPosition(W.matrixWorld),Ct.position.copy(ii),oa.copy(Ct.position),oa.add(Dd[Ft]),Ct.up.copy(Ld[Ft]),Ct.lookAt(oa),Ct.updateMatrixWorld(),re.makeTranslation(-ii.x,-ii.y,-ii.z),co.multiplyMatrices(Ct.projectionMatrix,Ct.matrixWorldInverse),N._frustum.setFromProjectionMatrix(co,Ct.coordinateSystem,Ct.reversedDepth)}else N.updateMatrices(W);i=N.getFrustum(),D(O,Z,N.camera,W,this.type)}N.isPointLightShadow!==!0&&this.type===ri&&_(N,Z),N.needsUpdate=!1}f=this.type,w.needsUpdate=!1,t.setRenderTarget(P,$,K)}}function Nd(t,n){let e=new function(){let m=!1,R=new ae,A=null,x=new ae(0,0,0,0);return{setMask:function(B){A!==B&&!m&&(t.colorMask(B,B,B,B),A=B)},setLocked:function(B){m=B},setClear:function(B,z,it,J,wt){wt===!0&&(B*=J,z*=J,it*=J),R.set(B,z,it,J),x.equals(R)===!1&&(t.clearColor(B,z,it,J),x.copy(R))},reset:function(){m=!1,A=null,x.set(-1,0,0,0)}}},i=new function(){let m=!1,R=!1,A=null,x=null,B=null;return{setReversed:function(z){if(R!==z){let it=n.get("EXT_clip_control");z?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT),R=z;let J=B;B=null,this.setClear(J)}},getReversed:function(){return R},setTest:function(z){z?mt(t.DEPTH_TEST):Nt(t.DEPTH_TEST)},setMask:function(z){A!==z&&!m&&(t.depthMask(z),A=z)},setFunc:function(z){if(R&&(z=xc[z]),x!==z){switch(z){case sc:t.depthFunc(t.NEVER);break;case oc:t.depthFunc(t.ALWAYS);break;case rc:t.depthFunc(t.LESS);break;case Ur:t.depthFunc(t.LEQUAL);break;case ac:t.depthFunc(t.EQUAL);break;case ic:t.depthFunc(t.GEQUAL);break;case nc:t.depthFunc(t.GREATER);break;case ec:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}x=z}},setLocked:function(z){m=z},setClear:function(z){B!==z&&(B=z,R&&(z=1-z),t.clearDepth(z))},reset:function(){m=!1,A=null,x=null,B=null,R=!1}}},a=new function(){let m=!1,R=null,A=null,x=null,B=null,z=null,it=null,J=null,wt=null;return{setTest:function(lt){m||(lt?mt(t.STENCIL_TEST):Nt(t.STENCIL_TEST))},setMask:function(lt){R!==lt&&!m&&(t.stencilMask(lt),R=lt)},setFunc:function(lt,ht,q){(A!==lt||x!==ht||B!==q)&&(t.stencilFunc(lt,ht,q),A=lt,x=ht,B=q)},setOp:function(lt,ht,q){(z!==lt||it!==ht||J!==q)&&(t.stencilOp(lt,ht,q),z=lt,it=ht,J=q)},setLocked:function(lt){m=lt},setClear:function(lt){wt!==lt&&(t.clearStencil(lt),wt=lt)},reset:function(){m=!1,R=null,A=null,x=null,B=null,z=null,it=null,J=null,wt=null}}},r=new WeakMap,o=new WeakMap,l={},c={},u={},s=new WeakMap,h=[],S=null,g=!1,T=null,d=null,w=null,f=null,_=null,U=null,D=null,L=new se(0,0,0),E=0,O=!1,Z=null,P=null,$=null,K=null,nt=null,at=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,W=t.getParameter(t.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=j>=2);let N=null,dt={},yt=t.getParameter(t.SCISSOR_BOX),Kt=t.getParameter(t.VIEWPORT),Ft=new ae().fromArray(yt),Ct=new ae().fromArray(Kt);function re(m,R,A,x){let B=new Uint8Array(4),z=t.createTexture();t.bindTexture(m,z),t.texParameteri(m,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(m,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let it=0;it<A;it++)m===t.TEXTURE_3D||m===t.TEXTURE_2D_ARRAY?t.texImage3D(R,0,t.RGBA,1,1,x,0,t.RGBA,t.UNSIGNED_BYTE,B):t.texImage2D(R+it,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,B);return z}let de={};function mt(m){l[m]!==!0&&(t.enable(m),l[m]=!0)}function Nt(m){l[m]!==!1&&(t.disable(m),l[m]=!1)}de[t.TEXTURE_2D]=re(t.TEXTURE_2D,t.TEXTURE_2D,1),de[t.TEXTURE_CUBE_MAP]=re(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[t.TEXTURE_2D_ARRAY]=re(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),de[t.TEXTURE_3D]=re(t.TEXTURE_3D,t.TEXTURE_3D,1,1),e.setClear(0,0,0,1),i.setClear(1),a.setClear(0),mt(t.DEPTH_TEST),i.setFunc(Ur),v(!1),y(Ir),mt(t.CULL_FACE),b(wn);let Zt={[ei]:t.FUNC_ADD,[wl]:t.FUNC_SUBTRACT,[bl]:t.FUNC_REVERSE_SUBTRACT};Zt[Sc]=t.MIN,Zt[Tc]=t.MAX;let $t={[zl]:t.ZERO,[Fl]:t.ONE,[Ol]:t.SRC_COLOR,[Il]:t.SRC_ALPHA,[Nl]:t.SRC_ALPHA_SATURATE,[Ul]:t.DST_COLOR,[Ll]:t.DST_ALPHA,[Dl]:t.ONE_MINUS_SRC_COLOR,[Pl]:t.ONE_MINUS_SRC_ALPHA,[Al]:t.ONE_MINUS_DST_COLOR,[Rl]:t.ONE_MINUS_DST_ALPHA,[Cl]:t.CONSTANT_COLOR,[yl]:t.ONE_MINUS_CONSTANT_COLOR,[Ml]:t.CONSTANT_ALPHA,[El]:t.ONE_MINUS_CONSTANT_ALPHA};function b(m,R,A,x,B,z,it,J,wt,lt){if(m!==wn){if(g===!1&&(mt(t.BLEND),g=!0),m===uc)B=B||R,z=z||A,it=it||x,(R!==d||B!==_)&&(t.blendEquationSeparate(Zt[R],Zt[B]),d=R,_=B),(A!==w||x!==f||z!==U||it!==D)&&(t.blendFuncSeparate($t[A],$t[x],$t[z],$t[it]),w=A,f=x,U=z,D=it),(J.equals(L)===!1||wt!==E)&&(t.blendColor(J.r,J.g,J.b,wt),L.copy(J),E=wt),T=m,O=!1;else if(m!==T||lt!==O){if((d!==ei||_!==ei)&&(t.blendEquation(t.FUNC_ADD),d=ei,_=ei),lt)switch(m){case Ai:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case zr:t.blendFunc(t.ONE,t.ONE);break;case Fr:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Or:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:oe("WebGLState: Invalid blending: ",m)}else switch(m){case Ai:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case zr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Fr:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Or:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",m)}w=null,f=null,U=null,D=null,L.set(0,0,0),E=0,T=m,O=lt}}else g===!0&&(Nt(t.BLEND),g=!1)}function v(m){Z!==m&&(m?t.frontFace(t.CW):t.frontFace(t.CCW),Z=m)}function y(m){m!==lc?(mt(t.CULL_FACE),m!==P&&(m===Ir?t.cullFace(t.BACK):m===cc?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Nt(t.CULL_FACE),P=m}function V(m,R,A){m?(mt(t.POLYGON_OFFSET_FILL),(K!==R||nt!==A)&&(K=R,nt=A,i.getReversed()&&(R=-R),t.polygonOffset(R,A))):Nt(t.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:i,stencil:a},enable:mt,disable:Nt,bindFramebuffer:function(m,R){return u[m]!==R&&(t.bindFramebuffer(m,R),u[m]=R,m===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=R),m===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=R),!0)},drawBuffers:function(m,R){let A=h,x=!1;if(m){A=s.get(R),A===void 0&&(A=[],s.set(R,A));let B=m.textures;if(A.length!==B.length||A[0]!==t.COLOR_ATTACHMENT0){for(let z=0,it=B.length;z<it;z++)A[z]=t.COLOR_ATTACHMENT0+z;A.length=B.length,x=!0}}else A[0]!==t.BACK&&(A[0]=t.BACK,x=!0);x&&t.drawBuffers(A)},useProgram:function(m){return S!==m&&(t.useProgram(m),S=m,!0)},setBlending:b,setMaterial:function(m,R){m.side===rn?Nt(t.CULL_FACE):mt(t.CULL_FACE);let A=m.side===We;R&&(A=!A),v(A),m.blending===Ai&&m.transparent===!1?b(wn):b(m.blending,m.blendEquation,m.blendSrc,m.blendDst,m.blendEquationAlpha,m.blendSrcAlpha,m.blendDstAlpha,m.blendColor,m.blendAlpha,m.premultipliedAlpha),i.setFunc(m.depthFunc),i.setTest(m.depthTest),i.setMask(m.depthWrite),e.setMask(m.colorWrite);let x=m.stencilWrite;a.setTest(x),x&&(a.setMask(m.stencilWriteMask),a.setFunc(m.stencilFunc,m.stencilRef,m.stencilFuncMask),a.setOp(m.stencilFail,m.stencilZFail,m.stencilZPass)),V(m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits),m.alphaToCoverage===!0?mt(t.SAMPLE_ALPHA_TO_COVERAGE):Nt(t.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:v,setCullFace:y,setLineWidth:function(m){m!==$&&(k&&t.lineWidth(m),$=m)},setPolygonOffset:V,setScissorTest:function(m){m?mt(t.SCISSOR_TEST):Nt(t.SCISSOR_TEST)},activeTexture:function(m){m===void 0&&(m=t.TEXTURE0+at-1),N!==m&&(t.activeTexture(m),N=m)},bindTexture:function(m,R,A){A===void 0&&(A=N===null?t.TEXTURE0+at-1:N);let x=dt[A];x===void 0&&(x={type:void 0,texture:void 0},dt[A]=x),(x.type!==m||x.texture!==R)&&(N!==A&&(t.activeTexture(A),N=A),t.bindTexture(m,R||de[m]),x.type=m,x.texture=R)},unbindTexture:function(){let m=dt[N];m!==void 0&&m.type!==void 0&&(t.bindTexture(m.type,null),m.type=void 0,m.texture=void 0)},compressedTexImage2D:function(){try{t.compressedTexImage2D(...arguments)}catch(m){oe("WebGLState:",m)}},compressedTexImage3D:function(){try{t.compressedTexImage3D(...arguments)}catch(m){oe("WebGLState:",m)}},texImage2D:function(){try{t.texImage2D(...arguments)}catch(m){oe("WebGLState:",m)}},texImage3D:function(){try{t.texImage3D(...arguments)}catch(m){oe("WebGLState:",m)}},pixelStorei:function(m,R){c[m]!==R&&(t.pixelStorei(m,R),c[m]=R)},getParameter:function(m){return c[m]!==void 0?c[m]:t.getParameter(m)},updateUBOMapping:function(m,R){let A=o.get(R);A===void 0&&(A=new WeakMap,o.set(R,A));let x=A.get(m);x===void 0&&(x=t.getUniformBlockIndex(R,m.name),A.set(m,x))},uniformBlockBinding:function(m,R){let A=o.get(R).get(m);r.get(R)!==A&&(t.uniformBlockBinding(R,A,m.__bindingPointIndex),r.set(R,A))},texStorage2D:function(){try{t.texStorage2D(...arguments)}catch(m){oe("WebGLState:",m)}},texStorage3D:function(){try{t.texStorage3D(...arguments)}catch(m){oe("WebGLState:",m)}},texSubImage2D:function(){try{t.texSubImage2D(...arguments)}catch(m){oe("WebGLState:",m)}},texSubImage3D:function(){try{t.texSubImage3D(...arguments)}catch(m){oe("WebGLState:",m)}},compressedTexSubImage2D:function(){try{t.compressedTexSubImage2D(...arguments)}catch(m){oe("WebGLState:",m)}},compressedTexSubImage3D:function(){try{t.compressedTexSubImage3D(...arguments)}catch(m){oe("WebGLState:",m)}},scissor:function(m){Ft.equals(m)===!1&&(t.scissor(m.x,m.y,m.z,m.w),Ft.copy(m))},viewport:function(m){Ct.equals(m)===!1&&(t.viewport(m.x,m.y,m.z,m.w),Ct.copy(m))},reset:function(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),i.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),l={},c={},N=null,dt={},u={},s=new WeakMap,h=[],S=null,g=!1,T=null,d=null,w=null,f=null,_=null,U=null,D=null,L=new se(0,0,0),E=0,O=!1,Z=null,P=null,$=null,K=null,nt=null,Ft.set(0,0,t.canvas.width,t.canvas.height),Ct.set(0,0,t.canvas.width,t.canvas.height),e.reset(),i.reset(),a.reset()}}}function Id(t,n,e,i,a,r,o){let l,c=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,u=!(typeof navigator>"u")&&/OculusBrowser/g.test(navigator.userAgent),s=new _t,h=new WeakMap,S=new Set,g=new WeakMap,T=!1;try{T=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(b,v){return T?new OffscreenCanvas(b,v):wc("canvas")}function w(b,v,y){let V=1,m=$t(b);if((m.width>y||m.height>y)&&(V=y/Math.max(m.width,m.height)),V<1){if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let R=Math.floor(V*m.width),A=Math.floor(V*m.height);l===void 0&&(l=d(R,A));let x=v?d(R,A):l;return x.width=R,x.height=A,x.getContext("2d").drawImage(b,0,0,R,A),ie("WebGLRenderer: Texture has been resized from ("+m.width+"x"+m.height+") to ("+R+"x"+A+")."),x}return"data"in b&&ie("WebGLRenderer: Image in DataTexture is too big ("+m.width+"x"+m.height+")."),b}return b}function f(b){return b.generateMipmaps}function _(b){t.generateMipmap(b)}function U(b){return b.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?t.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function D(b,v,y,V,m,R=!1){if(b!==null){if(t[b]!==void 0)return t[b];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let A;V&&(A=n.get("EXT_texture_norm16"),A||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let x=v;if(v===t.RED&&(y===t.FLOAT&&(x=t.R32F),y===t.HALF_FLOAT&&(x=t.R16F),y===t.UNSIGNED_BYTE&&(x=t.R8),y===t.UNSIGNED_SHORT&&A&&(x=A.R16_EXT),y===t.SHORT&&A&&(x=A.R16_SNORM_EXT)),v===t.RED_INTEGER&&(y===t.UNSIGNED_BYTE&&(x=t.R8UI),y===t.UNSIGNED_SHORT&&(x=t.R16UI),y===t.UNSIGNED_INT&&(x=t.R32UI),y===t.BYTE&&(x=t.R8I),y===t.SHORT&&(x=t.R16I),y===t.INT&&(x=t.R32I)),v===t.RG&&(y===t.FLOAT&&(x=t.RG32F),y===t.HALF_FLOAT&&(x=t.RG16F),y===t.UNSIGNED_BYTE&&(x=t.RG8),y===t.UNSIGNED_SHORT&&A&&(x=A.RG16_EXT),y===t.SHORT&&A&&(x=A.RG16_SNORM_EXT)),v===t.RG_INTEGER&&(y===t.UNSIGNED_BYTE&&(x=t.RG8UI),y===t.UNSIGNED_SHORT&&(x=t.RG16UI),y===t.UNSIGNED_INT&&(x=t.RG32UI),y===t.BYTE&&(x=t.RG8I),y===t.SHORT&&(x=t.RG16I),y===t.INT&&(x=t.RG32I)),v===t.RGB_INTEGER&&(y===t.UNSIGNED_BYTE&&(x=t.RGB8UI),y===t.UNSIGNED_SHORT&&(x=t.RGB16UI),y===t.UNSIGNED_INT&&(x=t.RGB32UI),y===t.BYTE&&(x=t.RGB8I),y===t.SHORT&&(x=t.RGB16I),y===t.INT&&(x=t.RGB32I)),v===t.RGBA_INTEGER&&(y===t.UNSIGNED_BYTE&&(x=t.RGBA8UI),y===t.UNSIGNED_SHORT&&(x=t.RGBA16UI),y===t.UNSIGNED_INT&&(x=t.RGBA32UI),y===t.BYTE&&(x=t.RGBA8I),y===t.SHORT&&(x=t.RGBA16I),y===t.INT&&(x=t.RGBA32I)),v===t.RGB&&(y===t.UNSIGNED_SHORT&&A&&(x=A.RGB16_EXT),y===t.SHORT&&A&&(x=A.RGB16_SNORM_EXT),y===t.UNSIGNED_INT_5_9_9_9_REV&&(x=t.RGB9_E5),y===t.UNSIGNED_INT_10F_11F_11F_REV&&(x=t.R11F_G11F_B10F)),v===t.RGBA){let B=R?$o:ce.getTransfer(m);y===t.FLOAT&&(x=t.RGBA32F),y===t.HALF_FLOAT&&(x=t.RGBA16F),y===t.UNSIGNED_BYTE&&(x=B===Qt?t.SRGB8_ALPHA8:t.RGBA8),y===t.UNSIGNED_SHORT&&A&&(x=A.RGBA16_EXT),y===t.SHORT&&A&&(x=A.RGBA16_SNORM_EXT),y===t.UNSIGNED_SHORT_4_4_4_4&&(x=t.RGBA4),y===t.UNSIGNED_SHORT_5_5_5_1&&(x=t.RGB5_A1)}return(x===t.R16F||x===t.R32F||x===t.RG16F||x===t.RG32F||x===t.RGBA16F||x===t.RGBA32F)&&n.get("EXT_color_buffer_float"),x}function L(b,v){let y;return b?v===null||v===Dn||v===di?y=t.DEPTH24_STENCIL8:v===ze?y=t.DEPTH32F_STENCIL8:v===Ni&&(y=t.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Dn||v===di?y=t.DEPTH_COMPONENT24:v===ze?y=t.DEPTH_COMPONENT32F:v===Ni&&(y=t.DEPTH_COMPONENT16),y}function E(b,v){return f(b)===!0||b.isFramebufferTexture&&b.minFilter!==Te&&b.minFilter!==jt?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function O(b){let v=b.target;v.removeEventListener("dispose",O),(function(y){let V=i.get(y);if(V.__webglInit===void 0)return;let m=y.source,R=g.get(m);if(R){let A=R[V.__cacheKey];A.usedTimes--,A.usedTimes===0&&P(y),Object.keys(R).length===0&&g.delete(m)}i.remove(y)})(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&S.delete(v)}function Z(b){let v=b.target;v.removeEventListener("dispose",Z),(function(y){let V=i.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),i.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let R=0;R<6;R++){if(Array.isArray(V.__webglFramebuffer[R]))for(let A=0;A<V.__webglFramebuffer[R].length;A++)t.deleteFramebuffer(V.__webglFramebuffer[R][A]);else t.deleteFramebuffer(V.__webglFramebuffer[R]);V.__webglDepthbuffer&&t.deleteRenderbuffer(V.__webglDepthbuffer[R])}else{if(Array.isArray(V.__webglFramebuffer))for(let R=0;R<V.__webglFramebuffer.length;R++)t.deleteFramebuffer(V.__webglFramebuffer[R]);else t.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&t.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&t.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let R=0;R<V.__webglColorRenderbuffer.length;R++)V.__webglColorRenderbuffer[R]&&t.deleteRenderbuffer(V.__webglColorRenderbuffer[R]);V.__webglDepthRenderbuffer&&t.deleteRenderbuffer(V.__webglDepthRenderbuffer)}let m=y.textures;for(let R=0,A=m.length;R<A;R++){let x=i.get(m[R]);x.__webglTexture&&(t.deleteTexture(x.__webglTexture),o.memory.textures--),i.remove(m[R])}i.remove(y)})(v)}function P(b){let v=i.get(b);t.deleteTexture(v.__webglTexture);let y=b.source;delete g.get(y)[v.__cacheKey],o.memory.textures--}let $=0;function K(b,v){let y=i.get(b);if(b.isVideoTexture&&(function(V){let m=o.render.frame;h.get(V)!==m&&(h.set(V,m),V.update())})(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&y.__version!==b.version){let V=b.image;if(V===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else{if(V.complete!==!1)return void dt(y,b,v);ie("WebGLRenderer: Texture marked for update but image is incomplete")}}else b.isExternalTexture&&(y.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(t.TEXTURE_2D,y.__webglTexture,t.TEXTURE0+v)}let nt={[ai]:t.REPEAT,[De]:t.CLAMP_TO_EDGE,[Bl]:t.MIRRORED_REPEAT},at={[Te]:t.NEAREST,[Vl]:t.NEAREST_MIPMAP_NEAREST,[wi]:t.NEAREST_MIPMAP_LINEAR,[jt]:t.LINEAR,[na]:t.LINEAR_MIPMAP_NEAREST,[Pn]:t.LINEAR_MIPMAP_LINEAR},k={[Xl]:t.NEVER,[$l]:t.ALWAYS,[Wl]:t.LESS,[Pa]:t.LEQUAL,[kl]:t.EQUAL,[Aa]:t.GEQUAL,[Hl]:t.GREATER,[Gl]:t.NOTEQUAL};function j(b,v){if(v.type===ze&&n.has("OES_texture_float_linear")===!1&&(v.magFilter===jt||v.magFilter===na||v.magFilter===wi||v.magFilter===Pn||v.minFilter===jt||v.minFilter===na||v.minFilter===wi||v.minFilter===Pn)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(b,t.TEXTURE_WRAP_S,nt[v.wrapS]),t.texParameteri(b,t.TEXTURE_WRAP_T,nt[v.wrapT]),(b===t.TEXTURE_3D||b===t.TEXTURE_2D_ARRAY)&&t.texParameteri(b,t.TEXTURE_WRAP_R,nt[v.wrapR]),t.texParameteri(b,t.TEXTURE_MAG_FILTER,at[v.magFilter]),t.texParameteri(b,t.TEXTURE_MIN_FILTER,at[v.minFilter]),v.compareFunction&&(t.texParameteri(b,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(b,t.TEXTURE_COMPARE_FUNC,k[v.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Te||v.minFilter!==wi&&v.minFilter!==Pn||v.type===ze&&n.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let y=n.get("EXT_texture_filter_anisotropic");t.texParameterf(b,y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,a.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function W(b,v){let y=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",O));let V=v.source,m=g.get(V);m===void 0&&(m={},g.set(V,m));let R=(function(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()})(v);if(R!==b.__cacheKey){m[R]===void 0&&(m[R]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,y=!0),m[R].usedTimes++;let A=m[b.__cacheKey];A!==void 0&&(m[b.__cacheKey].usedTimes--,A.usedTimes===0&&P(v)),b.__cacheKey=R,b.__webglTexture=m[R].texture}return y}function N(b,v,y){return Math.floor(Math.floor(b/y)/v)}function dt(b,v,y){let V=t.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(V=t.TEXTURE_2D_ARRAY),v.isData3DTexture&&(V=t.TEXTURE_3D);let m=W(b,v),R=v.source;e.bindTexture(V,b.__webglTexture,t.TEXTURE0+y);let A=i.get(R);if(R.version!==A.__version||m===!0){if(e.activeTexture(t.TEXTURE0+y),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)==0){let H=ce.getPrimaries(ce.workingColorSpace),et=v.colorSpace===Bn?null:ce.getPrimaries(v.colorSpace),Dt=v.colorSpace===Bn||H===et?t.NONE:t.BROWSER_DEFAULT_WEBGL;e.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment);let x=w(v.image,!1,a.maxTextureSize);x=Zt(v,x);let B=r.convert(v.format,v.colorSpace),z=r.convert(v.type),it=D(v.internalFormat,B,z,v.normalized,v.colorSpace,v.isVideoTexture);j(V,v);let J,wt=v.mipmaps,lt=v.isVideoTexture!==!0,ht=A.__version===void 0||m===!0,q=R.dataReady,Xt=E(v,x);if(v.isDepthTexture)it=L(v.format===kn,v.type),ht&&(lt?e.texStorage2D(t.TEXTURE_2D,1,it,x.width,x.height):e.texImage2D(t.TEXTURE_2D,0,it,x.width,x.height,0,B,z,null));else if(v.isDataTexture)if(wt.length>0){lt&&ht&&e.texStorage2D(t.TEXTURE_2D,Xt,it,wt[0].width,wt[0].height);for(let H=0,et=wt.length;H<et;H++)J=wt[H],lt?q&&e.texSubImage2D(t.TEXTURE_2D,H,0,0,J.width,J.height,B,z,J.data):e.texImage2D(t.TEXTURE_2D,H,it,J.width,J.height,0,B,z,J.data);v.generateMipmaps=!1}else lt?(ht&&e.texStorage2D(t.TEXTURE_2D,Xt,it,x.width,x.height),q&&(function(H,et,Dt,Gt){let fe=H.updateRanges;if(fe.length===0)e.texSubImage2D(t.TEXTURE_2D,0,0,0,et.width,et.height,Dt,Gt,et.data);else{fe.sort((At,te)=>At.start-te.start);let pe=0;for(let At=1;At<fe.length;At++){let te=fe[pe],ee=fe[At],me=te.start+te.count,Ge=N(ee.start,et.width,4),Ve=N(te.start,et.width,4);ee.start<=me+1&&Ge===Ve&&N(ee.start+ee.count-1,et.width,4)===Ge?te.count=Math.max(te.count,ee.start+ee.count-te.start):(++pe,fe[pe]=ee)}fe.length=pe+1;let Ee=e.getParameter(t.UNPACK_ROW_LENGTH),vt=e.getParameter(t.UNPACK_SKIP_PIXELS),Ht=e.getParameter(t.UNPACK_SKIP_ROWS);e.pixelStorei(t.UNPACK_ROW_LENGTH,et.width);for(let At=0,te=fe.length;At<te;At++){let ee=fe[At],me=Math.floor(ee.start/4),Ge=Math.ceil(ee.count/4),Ve=me%et.width,gn=Math.floor(me/et.width),$e=Ge;e.pixelStorei(t.UNPACK_SKIP_PIXELS,Ve),e.pixelStorei(t.UNPACK_SKIP_ROWS,gn),e.texSubImage2D(t.TEXTURE_2D,0,Ve,gn,$e,1,Dt,Gt,et.data)}H.clearUpdateRanges(),e.pixelStorei(t.UNPACK_ROW_LENGTH,Ee),e.pixelStorei(t.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(t.UNPACK_SKIP_ROWS,Ht)}})(v,x,B,z)):e.texImage2D(t.TEXTURE_2D,0,it,x.width,x.height,0,B,z,x.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){lt&&ht&&e.texStorage3D(t.TEXTURE_2D_ARRAY,Xt,it,wt[0].width,wt[0].height,x.depth);for(let H=0,et=wt.length;H<et;H++)if(J=wt[H],v.format!==bn)if(B!==null)if(lt){if(q)if(v.layerUpdates.size>0){let Dt=Br(J.width,J.height,v.format,v.type);for(let Gt of v.layerUpdates){let fe=J.data.subarray(Gt*Dt/J.data.BYTES_PER_ELEMENT,(Gt+1)*Dt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,H,0,0,Gt,J.width,J.height,1,B,fe)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,H,0,0,0,J.width,J.height,x.depth,B,J.data)}else e.compressedTexImage3D(t.TEXTURE_2D_ARRAY,H,it,J.width,J.height,x.depth,0,J.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?q&&e.texSubImage3D(t.TEXTURE_2D_ARRAY,H,0,0,0,J.width,J.height,x.depth,B,z,J.data):e.texImage3D(t.TEXTURE_2D_ARRAY,H,it,J.width,J.height,x.depth,0,B,z,J.data)}else{lt&&ht&&e.texStorage2D(t.TEXTURE_2D,Xt,it,wt[0].width,wt[0].height);for(let H=0,et=wt.length;H<et;H++)J=wt[H],v.format!==bn?B!==null?lt?q&&e.compressedTexSubImage2D(t.TEXTURE_2D,H,0,0,J.width,J.height,B,J.data):e.compressedTexImage2D(t.TEXTURE_2D,H,it,J.width,J.height,0,J.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?q&&e.texSubImage2D(t.TEXTURE_2D,H,0,0,J.width,J.height,B,z,J.data):e.texImage2D(t.TEXTURE_2D,H,it,J.width,J.height,0,B,z,J.data)}else if(v.isDataArrayTexture)if(lt){if(ht&&e.texStorage3D(t.TEXTURE_2D_ARRAY,Xt,it,x.width,x.height,x.depth),q)if(v.layerUpdates.size>0){let H=Br(x.width,x.height,v.format,v.type);for(let et of v.layerUpdates){let Dt=x.data.subarray(et*H/x.data.BYTES_PER_ELEMENT,(et+1)*H/x.data.BYTES_PER_ELEMENT);e.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,et,x.width,x.height,1,B,z,Dt)}v.clearLayerUpdates()}else e.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,x.width,x.height,x.depth,B,z,x.data)}else e.texImage3D(t.TEXTURE_2D_ARRAY,0,it,x.width,x.height,x.depth,0,B,z,x.data);else if(v.isData3DTexture)lt?(ht&&e.texStorage3D(t.TEXTURE_3D,Xt,it,x.width,x.height,x.depth),q&&e.texSubImage3D(t.TEXTURE_3D,0,0,0,0,x.width,x.height,x.depth,B,z,x.data)):e.texImage3D(t.TEXTURE_3D,0,it,x.width,x.height,x.depth,0,B,z,x.data);else if(v.isFramebufferTexture){if(ht)if(lt)e.texStorage2D(t.TEXTURE_2D,Xt,it,x.width,x.height);else{let H=x.width,et=x.height;for(let Dt=0;Dt<Xt;Dt++)e.texImage2D(t.TEXTURE_2D,Dt,it,H,et,0,B,z,null),H>>=1,et>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in t){let H=t.canvas;if(H.hasAttribute("layoutsubtree")||H.setAttribute("layoutsubtree","true"),x.parentNode!==H)return H.appendChild(x),S.add(v),H.onpaint=et=>{let Dt=et.changedElements;for(let Gt of S)Dt.includes(Gt.image)&&(Gt.needsUpdate=!0)},void H.requestPaint();if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,x);else{let et=t.RGBA,Dt=t.RGBA,Gt=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,et,Dt,Gt,x)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(wt.length>0){if(lt&&ht){let H=$t(wt[0]);e.texStorage2D(t.TEXTURE_2D,Xt,it,H.width,H.height)}for(let H=0,et=wt.length;H<et;H++)J=wt[H],lt?q&&e.texSubImage2D(t.TEXTURE_2D,H,0,0,B,z,J):e.texImage2D(t.TEXTURE_2D,H,it,B,z,J);v.generateMipmaps=!1}else if(lt){if(ht){let H=$t(x);e.texStorage2D(t.TEXTURE_2D,Xt,it,H.width,H.height)}q&&e.texSubImage2D(t.TEXTURE_2D,0,0,0,B,z,x)}else e.texImage2D(t.TEXTURE_2D,0,it,B,z,x);f(v)&&_(V),A.__version=R.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function yt(b,v,y,V,m,R){let A=r.convert(y.format,y.colorSpace),x=r.convert(y.type),B=D(y.internalFormat,A,x,y.normalized,y.colorSpace),z=i.get(v),it=i.get(y);if(it.__renderTarget=v,!z.__hasExternalTextures){let J=Math.max(1,v.width>>R),wt=Math.max(1,v.height>>R);m===t.TEXTURE_3D||m===t.TEXTURE_2D_ARRAY?e.texImage3D(m,R,B,J,wt,v.depth,0,A,x,null):e.texImage2D(m,R,B,J,wt,0,A,x,null)}e.bindFramebuffer(t.FRAMEBUFFER,b),Nt(v)?c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,V,m,it.__webglTexture,0,mt(v)):(m===t.TEXTURE_2D||m>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&m<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,V,m,it.__webglTexture,R),e.bindFramebuffer(t.FRAMEBUFFER,null)}function Kt(b,v,y){if(t.bindRenderbuffer(t.RENDERBUFFER,b),v.depthBuffer){let V=v.depthTexture,m=V&&V.isDepthTexture?V.type:null,R=L(v.stencilBuffer,m),A=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Nt(v)?c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,mt(v),R,v.width,v.height):y?t.renderbufferStorageMultisample(t.RENDERBUFFER,mt(v),R,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,R,v.width,v.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,A,t.RENDERBUFFER,b)}else{let V=v.textures;for(let m=0;m<V.length;m++){let R=V[m],A=r.convert(R.format,R.colorSpace),x=r.convert(R.type),B=D(R.internalFormat,A,x,R.normalized,R.colorSpace);Nt(v)?c.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,mt(v),B,v.width,v.height):y?t.renderbufferStorageMultisample(t.RENDERBUFFER,mt(v),B,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,B,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ft(b,v,y){let V=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(t.FRAMEBUFFER,b),!v.depthTexture||!v.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let m=i.get(v.depthTexture);if(m.__renderTarget=v,(!m.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),V){if(m.__webglInit===void 0&&(m.__webglInit=!0,v.depthTexture.addEventListener("dispose",O)),m.__webglTexture===void 0){m.__webglTexture=t.createTexture(),e.bindTexture(t.TEXTURE_CUBE_MAP,m.__webglTexture),j(t.TEXTURE_CUBE_MAP,v.depthTexture);let z,it=r.convert(v.depthTexture.format),J=r.convert(v.depthTexture.type);v.depthTexture.format===fi?z=t.DEPTH_COMPONENT24:v.depthTexture.format===kn&&(z=t.DEPTH24_STENCIL8);for(let wt=0;wt<6;wt++)t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,z,v.width,v.height,0,it,J,null)}}else K(v.depthTexture,0);let R=m.__webglTexture,A=mt(v),x=V?t.TEXTURE_CUBE_MAP_POSITIVE_X+y:t.TEXTURE_2D,B=v.depthTexture.format===kn?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(v.depthTexture.format===fi)Nt(v)?c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,B,x,R,0,A):t.framebufferTexture2D(t.FRAMEBUFFER,B,x,R,0);else{if(v.depthTexture.format!==kn)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");Nt(v)?c.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,B,x,R,0,A):t.framebufferTexture2D(t.FRAMEBUFFER,B,x,R,0)}}function Ct(b){let v=i.get(b),y=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){let V=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),V){let m=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,V.removeEventListener("dispose",m)};V.addEventListener("dispose",m),v.__depthDisposeCallback=m}v.__boundDepthTexture=V}if(b.depthTexture&&!v.__autoAllocateDepthBuffer)if(y)for(let V=0;V<6;V++)Ft(v.__webglFramebuffer[V],b,V);else{let V=b.texture.mipmaps;V&&V.length>0?Ft(v.__webglFramebuffer[0],b,0):Ft(v.__webglFramebuffer,b,0)}else if(y){v.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[V]),v.__webglDepthbuffer[V]===void 0)v.__webglDepthbuffer[V]=t.createRenderbuffer(),Kt(v.__webglDepthbuffer[V],b,!1);else{let m=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,R=v.__webglDepthbuffer[V];t.bindRenderbuffer(t.RENDERBUFFER,R),t.framebufferRenderbuffer(t.FRAMEBUFFER,m,t.RENDERBUFFER,R)}}else{let V=b.texture.mipmaps;if(V&&V.length>0?e.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),Kt(v.__webglDepthbuffer,b,!1);else{let m=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,R=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,R),t.framebufferRenderbuffer(t.FRAMEBUFFER,m,t.RENDERBUFFER,R)}}e.bindFramebuffer(t.FRAMEBUFFER,null)}let re=[],de=[];function mt(b){return Math.min(a.maxSamples,b.samples)}function Nt(b){let v=i.get(b);return b.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Zt(b,v){let y=b.colorSpace,V=b.format,m=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||y!==dc&&y!==Bn&&(ce.getTransfer(y)===Qt?(V!==bn||m!==an)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",y)),v}function $t(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(s.width=b.naturalWidth||b.width,s.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(s.width=b.displayWidth,s.height=b.displayHeight):(s.width=b.width,s.height=b.height),s}this.allocateTextureUnit=function(){let b=$;return b>=a.maxTextures&&ie("WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+a.maxTextures),$+=1,b},this.resetTextureUnits=function(){$=0},this.getTextureUnits=function(){return $},this.setTextureUnits=function(b){$=b},this.setTexture2D=K,this.setTexture2DArray=function(b,v){let y=i.get(b);b.isRenderTargetTexture===!1&&b.version>0&&y.__version!==b.version?dt(y,b,v):(b.isExternalTexture&&(y.__webglTexture=b.sourceTexture?b.sourceTexture:null),e.bindTexture(t.TEXTURE_2D_ARRAY,y.__webglTexture,t.TEXTURE0+v))},this.setTexture3D=function(b,v){let y=i.get(b);b.isRenderTargetTexture===!1&&b.version>0&&y.__version!==b.version?dt(y,b,v):e.bindTexture(t.TEXTURE_3D,y.__webglTexture,t.TEXTURE0+v)},this.setTextureCube=function(b,v){let y=i.get(b);b.isCubeDepthTexture!==!0&&b.version>0&&y.__version!==b.version?(function(V,m,R){if(m.image.length!==6)return;let A=W(V,m),x=m.source;e.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture,t.TEXTURE0+R);let B=i.get(x);if(x.version!==B.__version||A===!0){e.activeTexture(t.TEXTURE0+R);let z=ce.getPrimaries(ce.workingColorSpace),it=m.colorSpace===Bn?null:ce.getPrimaries(m.colorSpace),J=m.colorSpace===Bn||z===it?t.NONE:t.BROWSER_DEFAULT_WEBGL;e.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,m.flipY),e.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),e.pixelStorei(t.UNPACK_ALIGNMENT,m.unpackAlignment),e.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let wt=m.isCompressedTexture||m.image[0].isCompressedTexture,lt=m.image[0]&&m.image[0].isDataTexture,ht=[];for(let vt=0;vt<6;vt++)ht[vt]=wt||lt?lt?m.image[vt].image:m.image[vt]:w(m.image[vt],!0,a.maxCubemapSize),ht[vt]=Zt(m,ht[vt]);let q,Xt=ht[0],H=r.convert(m.format,m.colorSpace),et=r.convert(m.type),Dt=D(m.internalFormat,H,et,m.normalized,m.colorSpace),Gt=m.isVideoTexture!==!0,fe=B.__version===void 0||A===!0,pe=x.dataReady,Ee=E(m,Xt);if(j(t.TEXTURE_CUBE_MAP,m),wt){Gt&&fe&&e.texStorage2D(t.TEXTURE_CUBE_MAP,Ee,Dt,Xt.width,Xt.height);for(let vt=0;vt<6;vt++){q=ht[vt].mipmaps;for(let Ht=0;Ht<q.length;Ht++){let At=q[Ht];m.format!==bn?H!==null?Gt?pe&&e.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht,0,0,At.width,At.height,H,At.data):e.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht,Dt,At.width,At.height,0,At.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?pe&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht,0,0,At.width,At.height,H,et,At.data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht,Dt,At.width,At.height,0,H,et,At.data)}}}else{if(q=m.mipmaps,Gt&&fe){q.length>0&&Ee++;let vt=$t(ht[0]);e.texStorage2D(t.TEXTURE_CUBE_MAP,Ee,Dt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(lt){Gt?pe&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ht[vt].width,ht[vt].height,H,et,ht[vt].data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Dt,ht[vt].width,ht[vt].height,0,H,et,ht[vt].data);for(let Ht=0;Ht<q.length;Ht++){let At=q[Ht].image[vt].image;Gt?pe&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht+1,0,0,At.width,At.height,H,et,At.data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht+1,Dt,At.width,At.height,0,H,et,At.data)}}else{Gt?pe&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,H,et,ht[vt]):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Dt,H,et,ht[vt]);for(let Ht=0;Ht<q.length;Ht++){let At=q[Ht];Gt?pe&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht+1,0,0,H,et,At.image[vt]):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ht+1,Dt,H,et,At.image[vt])}}}f(m)&&_(t.TEXTURE_CUBE_MAP),B.__version=x.version,m.onUpdate&&m.onUpdate(m)}V.__version=m.version})(y,b,v):e.bindTexture(t.TEXTURE_CUBE_MAP,y.__webglTexture,t.TEXTURE0+v)},this.rebindTextures=function(b,v,y){let V=i.get(b);v!==void 0&&yt(V.__webglFramebuffer,b,b.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),y!==void 0&&Ct(b)},this.setupRenderTarget=function(b){let v=b.texture,y=i.get(b),V=i.get(v);b.addEventListener("dispose",Z);let m=b.textures,R=b.isWebGLCubeRenderTarget===!0,A=m.length>1;if(A||(V.__webglTexture===void 0&&(V.__webglTexture=t.createTexture()),V.__version=v.version,o.memory.textures++),R){y.__webglFramebuffer=[];for(let x=0;x<6;x++)if(v.mipmaps&&v.mipmaps.length>0){y.__webglFramebuffer[x]=[];for(let B=0;B<v.mipmaps.length;B++)y.__webglFramebuffer[x][B]=t.createFramebuffer()}else y.__webglFramebuffer[x]=t.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){y.__webglFramebuffer=[];for(let x=0;x<v.mipmaps.length;x++)y.__webglFramebuffer[x]=t.createFramebuffer()}else y.__webglFramebuffer=t.createFramebuffer();if(A)for(let x=0,B=m.length;x<B;x++){let z=i.get(m[x]);z.__webglTexture===void 0&&(z.__webglTexture=t.createTexture(),o.memory.textures++)}if(b.samples>0&&Nt(b)===!1){y.__webglMultisampledFramebuffer=t.createFramebuffer(),y.__webglColorRenderbuffer=[],e.bindFramebuffer(t.FRAMEBUFFER,y.__webglMultisampledFramebuffer);for(let x=0;x<m.length;x++){let B=m[x];y.__webglColorRenderbuffer[x]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,y.__webglColorRenderbuffer[x]);let z=r.convert(B.format,B.colorSpace),it=r.convert(B.type),J=D(B.internalFormat,z,it,B.normalized,B.colorSpace,b.isXRRenderTarget===!0),wt=mt(b);t.renderbufferStorageMultisample(t.RENDERBUFFER,wt,J,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+x,t.RENDERBUFFER,y.__webglColorRenderbuffer[x])}t.bindRenderbuffer(t.RENDERBUFFER,null),b.depthBuffer&&(y.__webglDepthRenderbuffer=t.createRenderbuffer(),Kt(y.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(t.FRAMEBUFFER,null)}}if(R){e.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture),j(t.TEXTURE_CUBE_MAP,v);for(let x=0;x<6;x++)if(v.mipmaps&&v.mipmaps.length>0)for(let B=0;B<v.mipmaps.length;B++)yt(y.__webglFramebuffer[x][B],b,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+x,B);else yt(y.__webglFramebuffer[x],b,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+x,0);f(v)&&_(t.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(A){for(let x=0,B=m.length;x<B;x++){let z=m[x],it=i.get(z),J=t.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(J=b.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),e.bindTexture(J,it.__webglTexture),j(J,z),yt(y.__webglFramebuffer,b,z,t.COLOR_ATTACHMENT0+x,J,0),f(z)&&_(J)}e.unbindTexture()}else{let x=t.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(x=b.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),e.bindTexture(x,V.__webglTexture),j(x,v),v.mipmaps&&v.mipmaps.length>0)for(let B=0;B<v.mipmaps.length;B++)yt(y.__webglFramebuffer[B],b,v,t.COLOR_ATTACHMENT0,x,B);else yt(y.__webglFramebuffer,b,v,t.COLOR_ATTACHMENT0,x,0);f(v)&&_(x),e.unbindTexture()}b.depthBuffer&&Ct(b)},this.updateRenderTargetMipmap=function(b){let v=b.textures;for(let y=0,V=v.length;y<V;y++){let m=v[y];if(f(m)){let R=U(b),A=i.get(m).__webglTexture;e.bindTexture(R,A),_(R),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(b){if(b.samples>0){if(Nt(b)===!1){let v=b.textures,y=b.width,V=b.height,m=t.COLOR_BUFFER_BIT,R=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,A=i.get(b),x=v.length>1;if(x)for(let z=0;z<v.length;z++)e.bindFramebuffer(t.FRAMEBUFFER,A.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+z,t.RENDERBUFFER,null),e.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+z,t.TEXTURE_2D,null,0);e.bindFramebuffer(t.READ_FRAMEBUFFER,A.__webglMultisampledFramebuffer);let B=b.texture.mipmaps;B&&B.length>0?e.bindFramebuffer(t.DRAW_FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(t.DRAW_FRAMEBUFFER,A.__webglFramebuffer);for(let z=0;z<v.length;z++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(m|=t.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(m|=t.STENCIL_BUFFER_BIT)),x){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,A.__webglColorRenderbuffer[z]);let it=i.get(v[z]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,it,0)}t.blitFramebuffer(0,0,y,V,0,0,y,V,m,t.NEAREST),u===!0&&(re.length=0,de.length=0,re.push(t.COLOR_ATTACHMENT0+z),b.depthBuffer&&b.resolveDepthBuffer===!1&&(re.push(R),de.push(R),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,de)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(t.READ_FRAMEBUFFER,null),e.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),x)for(let z=0;z<v.length;z++){e.bindFramebuffer(t.FRAMEBUFFER,A.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+z,t.RENDERBUFFER,A.__webglColorRenderbuffer[z]);let it=i.get(v[z]).__webglTexture;e.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+z,t.TEXTURE_2D,it,0)}e.bindFramebuffer(t.DRAW_FRAMEBUFFER,A.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&u){let v=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}},this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Nt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Od(t,n){return{convert:function(e,i=Bn){let a,r=ce.getTransfer(i);if(e===an)return t.UNSIGNED_BYTE;if(e===Oo)return t.UNSIGNED_SHORT_4_4_4_4;if(e===Fo)return t.UNSIGNED_SHORT_5_5_5_1;if(e===ml)return t.UNSIGNED_INT_5_9_9_9_REV;if(e===vl)return t.UNSIGNED_INT_10F_11F_11F_REV;if(e===gl)return t.BYTE;if(e===_l)return t.SHORT;if(e===Ni)return t.UNSIGNED_SHORT;if(e===zo)return t.INT;if(e===Dn)return t.UNSIGNED_INT;if(e===ze)return t.FLOAT;if(e===Ye)return t.HALF_FLOAT;if(e===xl)return t.ALPHA;if(e===Sl)return t.RGB;if(e===bn)return t.RGBA;if(e===fi)return t.DEPTH_COMPONENT;if(e===kn)return t.DEPTH_STENCIL;if(e===Tl)return t.RED;if(e===Bo)return t.RED_INTEGER;if(e===Xn)return t.RG;if(e===Vo)return t.RG_INTEGER;if(e===Go)return t.RGBA_INTEGER;if(e===Ji||e===Qi||e===ta||e===ea)if(r===Qt){if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(e===Ji)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===Qi)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=n.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(e===Ji)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===Qi)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===ta)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===ea)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===ir||e===ar||e===rr||e===or){if(a=n.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(e===ir)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===ar)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===rr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===or)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===sr||e===lr||e===cr||e===ur||e===dr||e===da||e===fr){if(a=n.get("WEBGL_compressed_texture_etc"),a===null)return null;if(e===sr||e===lr)return r===Qt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(e===cr)return r===Qt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(e===ur)return a.COMPRESSED_R11_EAC;if(e===dr)return a.COMPRESSED_SIGNED_R11_EAC;if(e===da)return a.COMPRESSED_RG11_EAC;if(e===fr)return a.COMPRESSED_SIGNED_RG11_EAC}if(e===pr||e===hr||e===mr||e===vr||e===gr||e===_r||e===xr||e===Sr||e===Tr||e===br||e===wr||e===Er||e===Mr||e===yr){if(a=n.get("WEBGL_compressed_texture_astc"),a===null)return null;if(e===pr)return r===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===hr)return r===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===mr)return r===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===vr)return r===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===gr)return r===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===_r)return r===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===xr)return r===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===Sr)return r===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===Tr)return r===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===br)return r===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===wr)return r===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===Er)return r===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===Mr)return r===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===yr)return r===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===Cr||e===Rr||e===Ar){if(a=n.get("EXT_texture_compression_bptc"),a===null)return null;if(e===Cr)return r===Qt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===Rr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===Ar)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===Pr||e===Dr||e===fa||e===Lr){if(a=n.get("EXT_texture_compression_rgtc"),a===null)return null;if(e===Pr)return a.COMPRESSED_RED_RGTC1_EXT;if(e===Dr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===fa)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===Lr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===di?t.UNSIGNED_INT_24_8:t[e]!==void 0?t[e]:null}}}var Fd=new En,cs=new Pt;function zd(t,n){function e(a,r){a.matrixAutoUpdate===!0&&a.updateMatrix(),r.value.copy(a.matrix)}function i(a,r){a.opacity.value=r.opacity,r.color&&a.diffuse.value.copy(r.color),r.emissive&&a.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(a.map.value=r.map,e(r.map,a.mapTransform)),r.alphaMap&&(a.alphaMap.value=r.alphaMap,e(r.alphaMap,a.alphaMapTransform)),r.bumpMap&&(a.bumpMap.value=r.bumpMap,e(r.bumpMap,a.bumpMapTransform),a.bumpScale.value=r.bumpScale,r.side===We&&(a.bumpScale.value*=-1)),r.normalMap&&(a.normalMap.value=r.normalMap,e(r.normalMap,a.normalMapTransform),a.normalScale.value.copy(r.normalScale),r.side===We&&a.normalScale.value.negate()),r.displacementMap&&(a.displacementMap.value=r.displacementMap,e(r.displacementMap,a.displacementMapTransform),a.displacementScale.value=r.displacementScale,a.displacementBias.value=r.displacementBias),r.emissiveMap&&(a.emissiveMap.value=r.emissiveMap,e(r.emissiveMap,a.emissiveMapTransform)),r.specularMap&&(a.specularMap.value=r.specularMap,e(r.specularMap,a.specularMapTransform)),r.alphaTest>0&&(a.alphaTest.value=r.alphaTest);let o=n.get(r),l=o.envMap,c=o.envMapRotation;l&&(a.envMap.value=l,a.envMapRotation.value.setFromMatrix4(Fd.makeRotationFromEuler(c)).transpose(),l.isCubeTexture&&l.isRenderTargetTexture===!1&&a.envMapRotation.value.premultiply(cs),a.reflectivity.value=r.reflectivity,a.ior.value=r.ior,a.refractionRatio.value=r.refractionRatio),r.lightMap&&(a.lightMap.value=r.lightMap,a.lightMapIntensity.value=r.lightMapIntensity,e(r.lightMap,a.lightMapTransform)),r.aoMap&&(a.aoMap.value=r.aoMap,a.aoMapIntensity.value=r.aoMapIntensity,e(r.aoMap,a.aoMapTransform))}return{refreshFogUniforms:function(a,r){r.color.getRGB(a.fogColor.value,ko(t)),r.isFog?(a.fogNear.value=r.near,a.fogFar.value=r.far):r.isFogExp2&&(a.fogDensity.value=r.density)},refreshMaterialUniforms:function(a,r,o,l,c){r.isNodeMaterial?r.uniformsNeedUpdate=!1:r.isMeshBasicMaterial?i(a,r):r.isMeshLambertMaterial?(i(a,r),r.envMap&&(a.envMapIntensity.value=r.envMapIntensity)):r.isMeshToonMaterial?(i(a,r),(function(u,s){s.gradientMap&&(u.gradientMap.value=s.gradientMap)})(a,r)):r.isMeshPhongMaterial?(i(a,r),(function(u,s){u.specular.value.copy(s.specular),u.shininess.value=Math.max(s.shininess,1e-4)})(a,r),r.envMap&&(a.envMapIntensity.value=r.envMapIntensity)):r.isMeshStandardMaterial?(i(a,r),(function(u,s){u.metalness.value=s.metalness,s.metalnessMap&&(u.metalnessMap.value=s.metalnessMap,e(s.metalnessMap,u.metalnessMapTransform)),u.roughness.value=s.roughness,s.roughnessMap&&(u.roughnessMap.value=s.roughnessMap,e(s.roughnessMap,u.roughnessMapTransform)),s.envMap&&(u.envMapIntensity.value=s.envMapIntensity)})(a,r),r.isMeshPhysicalMaterial&&(function(u,s,h){u.ior.value=s.ior,s.sheen>0&&(u.sheenColor.value.copy(s.sheenColor).multiplyScalar(s.sheen),u.sheenRoughness.value=s.sheenRoughness,s.sheenColorMap&&(u.sheenColorMap.value=s.sheenColorMap,e(s.sheenColorMap,u.sheenColorMapTransform)),s.sheenRoughnessMap&&(u.sheenRoughnessMap.value=s.sheenRoughnessMap,e(s.sheenRoughnessMap,u.sheenRoughnessMapTransform))),s.clearcoat>0&&(u.clearcoat.value=s.clearcoat,u.clearcoatRoughness.value=s.clearcoatRoughness,s.clearcoatMap&&(u.clearcoatMap.value=s.clearcoatMap,e(s.clearcoatMap,u.clearcoatMapTransform)),s.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=s.clearcoatRoughnessMap,e(s.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),s.clearcoatNormalMap&&(u.clearcoatNormalMap.value=s.clearcoatNormalMap,e(s.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(s.clearcoatNormalScale),s.side===We&&u.clearcoatNormalScale.value.negate())),s.dispersion>0&&(u.dispersion.value=s.dispersion),s.iridescence>0&&(u.iridescence.value=s.iridescence,u.iridescenceIOR.value=s.iridescenceIOR,u.iridescenceThicknessMinimum.value=s.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=s.iridescenceThicknessRange[1],s.iridescenceMap&&(u.iridescenceMap.value=s.iridescenceMap,e(s.iridescenceMap,u.iridescenceMapTransform)),s.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=s.iridescenceThicknessMap,e(s.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),s.transmission>0&&(u.transmission.value=s.transmission,u.transmissionSamplerMap.value=h.texture,u.transmissionSamplerSize.value.set(h.width,h.height),s.transmissionMap&&(u.transmissionMap.value=s.transmissionMap,e(s.transmissionMap,u.transmissionMapTransform)),u.thickness.value=s.thickness,s.thicknessMap&&(u.thicknessMap.value=s.thicknessMap,e(s.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=s.attenuationDistance,u.attenuationColor.value.copy(s.attenuationColor)),s.anisotropy>0&&(u.anisotropyVector.value.set(s.anisotropy*Math.cos(s.anisotropyRotation),s.anisotropy*Math.sin(s.anisotropyRotation)),s.anisotropyMap&&(u.anisotropyMap.value=s.anisotropyMap,e(s.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=s.specularIntensity,u.specularColor.value.copy(s.specularColor),s.specularColorMap&&(u.specularColorMap.value=s.specularColorMap,e(s.specularColorMap,u.specularColorMapTransform)),s.specularIntensityMap&&(u.specularIntensityMap.value=s.specularIntensityMap,e(s.specularIntensityMap,u.specularIntensityMapTransform))})(a,r,c)):r.isMeshMatcapMaterial?(i(a,r),(function(u,s){s.matcap&&(u.matcap.value=s.matcap)})(a,r)):r.isMeshDepthMaterial?i(a,r):r.isMeshDistanceMaterial?(i(a,r),(function(u,s){let h=n.get(s).light;u.referencePosition.value.setFromMatrixPosition(h.matrixWorld),u.nearDistance.value=h.shadow.camera.near,u.farDistance.value=h.shadow.camera.far})(a,r)):r.isMeshNormalMaterial?i(a,r):r.isLineBasicMaterial?((function(u,s){u.diffuse.value.copy(s.color),u.opacity.value=s.opacity,s.map&&(u.map.value=s.map,e(s.map,u.mapTransform))})(a,r),r.isLineDashedMaterial&&(function(u,s){u.dashSize.value=s.dashSize,u.totalSize.value=s.dashSize+s.gapSize,u.scale.value=s.scale})(a,r)):r.isPointsMaterial?(function(u,s,h,S){u.diffuse.value.copy(s.color),u.opacity.value=s.opacity,u.size.value=s.size*h,u.scale.value=.5*S,s.map&&(u.map.value=s.map,e(s.map,u.uvTransform)),s.alphaMap&&(u.alphaMap.value=s.alphaMap,e(s.alphaMap,u.alphaMapTransform)),s.alphaTest>0&&(u.alphaTest.value=s.alphaTest)})(a,r,o,l):r.isSpriteMaterial?(function(u,s){u.diffuse.value.copy(s.color),u.opacity.value=s.opacity,u.rotation.value=s.rotation,s.map&&(u.map.value=s.map,e(s.map,u.mapTransform)),s.alphaMap&&(u.alphaMap.value=s.alphaMap,e(s.alphaMap,u.alphaMapTransform)),s.alphaTest>0&&(u.alphaTest.value=s.alphaTest)})(a,r):r.isShadowMaterial?(a.color.value.copy(r.color),a.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}cs.set(-1,0,0,0,1,0,0,0,1);var Bd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),un=null,Vd=class{constructor(t={}){let n,{canvas:e=sl(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:s="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:S=!1,outputBufferType:g=an}=t;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");n=i.getContextAttributes().alpha}else n=o;let T=g,d=new Set([Go,Vo,Bo]),w=new Set([an,Dn,Ni,di,Oo,Fo]),f=new Uint32Array(4),_=new Int32Array(4),U=new Mt,D=null,L=null,E=[],O=[],Z=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,$=!1,K=null,nt=null,at=null,k=null;this._outputColorSpace=tn;let j=0,W=0,N=null,dt=-1,yt=null,Kt=new ae,Ft=new ae,Ct=null,re=new se(0),de=0,mt=e.width,Nt=e.height,Zt=1,$t=null,b=null,v=new ae(0,0,mt,Nt),y=new ae(0,0,mt,Nt),V=!1,m=new Uo,R=!1,A=!1,x=new En,B=new Mt,z=new ae,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function wt(){return N===null?Zt:1}let lt,ht,q,Xt,H,et,Dt,Gt,fe,pe,Ee,vt,Ht,At,te,ee,me,Ge,Ve,gn,$e,ln,xi,M=i;function Fa(p,C){return e.getContext(p,C)}try{let p={alpha:!0,depth:a,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:s,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ll}`),e.addEventListener("webglcontextlost",Ba,!1),e.addEventListener("webglcontextrestored",Va,!1),e.addEventListener("webglcontextcreationerror",Ga,!1),M===null){let C="webgl2";if(M=Fa(C,p),M===null)throw Fa(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(p){throw oe("WebGLRenderer: "+p.message),p}function za(){lt=new lu(M),lt.init(),$e=new Od(M,lt),ht=new ru(M,lt,t,$e),q=new Nd(M,lt),ht.reversedDepthBuffer&&S&&q.buffers.depth.setReversed(!0),nt=M.createFramebuffer(),at=M.createFramebuffer(),k=M.createFramebuffer(),Xt=new du(M),H=new wd,et=new Id(M,lt,q,H,ht,$e,Xt),Dt=new su(P),Gt=new tu(M),ln=new iu(M,Gt),fe=new cu(M,Gt,Xt,ln),pe=new pu(M,fe,Gt,ln,Xt),Ge=new fu(M,ht,et),te=new ou(H),Ee=new bd(P,Dt,lt,ht,ln,te),vt=new zd(P,H),Ht=new Md,At=new Pd(lt),me=new nu(P,Dt,q,pe,n,c),ee=new Ud(P,pe,ht),xi={update(){throw new Error("UniformsGroups are not supported by the Spline runtime")},bind(){throw new Error("UniformsGroups are not supported by the Spline runtime")},dispose(){}},Ve=new au(M,lt,Xt),gn=new uu(M,lt,Xt),Xt.programs=Ee.programs,P.capabilities=ht,P.extensions=lt,P.properties=H,P.renderLists=Ht,P.shadowMap=ee,P.state=q,P.info=Xt}za(),T!==an&&(Z=new mu(T,e.width,e.height,l,a,r));let ve=Object.assign(new Lo,{enabled:!1,isPresenting:!1,cameraAutoUpdate:!0,setFramebufferScaleFactor(){},setReferenceSpaceType(){},getReferenceSpace:()=>null,setReferenceSpace(){},getBaseLayer:()=>null,getBinding:()=>null,getFrame:()=>null,getSession:()=>null,async setSession(){throw new Error("WebXR is not supported by the Spline runtime")},getEnvironmentBlendMode(){},getDepthTexture:()=>null,updateCamera(){},getCamera:()=>null,getFoveation(){},setFoveation(){},hasDepthSensing:()=>!1,getDepthSensingMesh:()=>null,setAnimationLoop(){},getController:()=>null,getControllerGrip:()=>null,getHand:()=>null,dispose(){}});function Ba(p){p.preventDefault(),er("WebGLRenderer: Context Lost."),$=!0}function Va(){er("WebGLRenderer: Context Restored."),$=!1;let p=Xt.autoReset,C=ee.enabled,I=ee.autoUpdate,G=ee.needsUpdate,F=ee.type;za(),Xt.autoReset=p,ee.enabled=C,ee.autoUpdate=I,ee.needsUpdate=G,ee.type=F}function Ga(p){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",p.statusMessage)}function Ha(p){let C=p.target;C.removeEventListener("dispose",Ha),(function(I){(function(G){let F=H.get(G).programs;F!==void 0&&(F.forEach(function(tt){Ee.releaseProgram(tt)}),G.isShaderMaterial&&Ee.releaseShaderCache(G))})(I),H.remove(I)})(C)}function ka(p,C,I){p.transparent===!0&&p.side===rn&&p.forceSinglePass===!1?(p.side=We,p.needsUpdate=!0,Ti(p,C,I),p.side=ui,p.needsUpdate=!0,Ti(p,C,I),p.side=rn):Ti(p,C,I)}this.xr=ve,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let p=lt.get("WEBGL_lose_context");p&&p.loseContext()},this.forceContextRestore=function(){let p=lt.get("WEBGL_lose_context");p&&p.restoreContext()},this.getPixelRatio=function(){return Zt},this.setPixelRatio=function(p){p!==void 0&&(Zt=p,this.setSize(mt,Nt,!1))},this.getSize=function(p){return p.set(mt,Nt)},this.setSize=function(p,C,I=!0){ve.isPresenting?ie("WebGLRenderer: Can't change size while VR device is presenting."):(mt=p,Nt=C,e.width=Math.floor(p*Zt),e.height=Math.floor(C*Zt),I===!0&&(e.style.width=p+"px",e.style.height=C+"px"),Z!==null&&Z.setSize(e.width,e.height),this.setViewport(0,0,p,C))},this.getDrawingBufferSize=function(p){return p.set(mt*Zt,Nt*Zt).floor()},this.setDrawingBufferSize=function(p,C,I){mt=p,Nt=C,Zt=I,e.width=Math.floor(p*I),e.height=Math.floor(C*I),this.setViewport(0,0,p,C)},this.setEffects=function(p){if(T!==an){if(p){for(let C=0;C<p.length;C++)if(p[C].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Z.setEffects(p||[])}else oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(p){return p.copy(Kt)},this.getViewport=function(p){return p.copy(v)},this.setViewport=function(p,C,I,G){p.isVector4?v.set(p.x,p.y,p.z,p.w):v.set(p,C,I,G),q.viewport(Kt.copy(v).multiplyScalar(Zt).round())},this.getScissor=function(p){return p.copy(y)},this.setScissor=function(p,C,I,G){p.isVector4?y.set(p.x,p.y,p.z,p.w):y.set(p,C,I,G),q.scissor(Ft.copy(y).multiplyScalar(Zt).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(p){q.setScissorTest(V=p)},this.setOpaqueSort=function(p){$t=p},this.setTransparentSort=function(p){b=p},this.getClearColor=function(p){return p.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(p=!0,C=!0,I=!0){let G=0;if(p){let F=!1;if(N!==null){let tt=N.texture.format;F=d.has(tt)}if(F){let tt=N.texture.type,rt=w.has(tt),ct=me.getClearColor(),ut=me.getClearAlpha(),xt=ct.r,Lt=ct.g,Ut=ct.b;rt?(f[0]=xt,f[1]=Lt,f[2]=Ut,f[3]=ut,M.clearBufferuiv(M.COLOR,0,f)):(_[0]=xt,_[1]=Lt,_[2]=Ut,_[3]=ut,M.clearBufferiv(M.COLOR,0,_))}else G|=M.COLOR_BUFFER_BIT}C&&(G|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),I&&(G|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&M.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(p){p.setRenderer(this),K=p},this.dispose=function(){e.removeEventListener("webglcontextlost",Ba,!1),e.removeEventListener("webglcontextrestored",Va,!1),e.removeEventListener("webglcontextcreationerror",Ga,!1),me.dispose(),Ht.dispose(),At.dispose(),H.dispose(),Dt.dispose(),pe.dispose(),ln.dispose(),xi.dispose(),Ee.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Wa),ve.removeEventListener("sessionend",$a),Mn.stop()},this.renderBufferDirect=function(p,C,I,G,F,tt){C===null&&(C=it);let rt=F.isMesh&&F.matrixWorld.determinantAffine()<0,ct=(function(Rt,Me,ye,St,Tt){Me.isScene!==!0&&(Me=it),et.resetTextureUnits();let Xe=Me.fog,$i=St.isMeshStandardMaterial||St.isMeshLambertMaterial||St.isMeshPhongMaterial?Me.environment:null,bi=N===null?P.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ce.workingColorSpace,ti=St.isMeshStandardMaterial||St.isMeshLambertMaterial&&!St.envMap||St.isMeshPhongMaterial&&!St.envMap,Ze=Dt.get(St.envMap||$i,ti),Nn=St.vertexColors===!0&&!!ye.attributes.color&&ye.attributes.color.itemSize===4,cn=!!ye.attributes.tangent&&(!!St.normalMap||St.anisotropy>0),Xi=!!ye.morphAttributes.position,In=!!ye.morphAttributes.normal,Ks=!!ye.morphAttributes.color,Za=mn;St.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Za=P.toneMapping);let Ja=ye.morphAttributes.position||ye.morphAttributes.normal||ye.morphAttributes.color,Zs=Ja!==void 0?Ja.length:0,Et=H.get(St),yn=L.state.lights;if(R===!0&&(A===!0||Rt!==yt)){let zt=Rt===yt&&St.id===dt;te.setState(St,Rt,zt)}let ji=!1;St.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==yn.state.version||Et.outputColorSpace!==bi||Tt.isBatchedMesh&&Et.batching===!1||!Tt.isBatchedMesh&&Et.batching===!0||Tt.isBatchedMesh&&Et.batchingColor===!0&&Tt.colorTexture===null||Tt.isBatchedMesh&&Et.batchingColor===!1&&Tt.colorTexture!==null||Tt.isInstancedMesh&&Et.instancing===!1||!Tt.isInstancedMesh&&Et.instancing===!0||Tt.isSkinnedMesh&&Et.skinning===!1||!Tt.isSkinnedMesh&&Et.skinning===!0||Tt.isInstancedMesh&&Et.instancingColor===!0&&Tt.instanceColor===null||Tt.isInstancedMesh&&Et.instancingColor===!1&&Tt.instanceColor!==null||Tt.isInstancedMesh&&Et.instancingMorph===!0&&Tt.morphTexture===null||Tt.isInstancedMesh&&Et.instancingMorph===!1&&Tt.morphTexture!==null||Et.envMap!==Ze||St.fog===!0&&Et.fog!==Xe||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==te.numPlanes||Et.numIntersection!==te.numIntersection)||Et.vertexAlphas!==Nn||Et.vertexTangents!==cn||Et.morphTargets!==Xi||Et.morphNormals!==In||Et.morphColors!==Ks||Et.toneMapping!==Za||Et.morphTargetsCount!==Zs||!!Et.lightProbeGrid!=L.state.lightProbeGridArray.length>0)&&(ji=!0):(ji=!0,Et.__version=St.version);let _n=Et.currentProgram;ji===!0&&(_n=Ti(St,Me,Tt),K&&St.isNodeMaterial&&K.onUpdateProgram(St,_n,Et));let Qa=!1,On=!1,qi=!1,ne=_n.getUniforms(),He=Et.uniforms;if(q.useProgram(_n.program)&&(Qa=!0,On=!0,qi=!0),St.id!==dt&&(dt=St.id,On=!0),Et.needsLights){let zt=(function(he,Ki){if(he.length===0)return null;if(he.length===1)return he[0].texture!==null?he[0]:null;U.setFromMatrixPosition(Ki.matrixWorld);for(let Fn=0,Js=he.length;Fn<Js;Fn++){let Zi=he[Fn];if(Zi.texture!==null&&Zi.boundingBox.containsPoint(U))return Zi}return null})(L.state.lightProbeGridArray,Tt);Et.lightProbeGrid!==zt&&(Et.lightProbeGrid=zt,On=!0)}if(Qa||yt!==Rt){q.buffers.depth.getReversed()&&Rt.reversedDepth!==!0&&(Rt._reversedDepth=!0,Rt.updateProjectionMatrix()),ne.setValue(M,"projectionMatrix",Rt.projectionMatrix),ne.setValue(M,"viewMatrix",Rt.matrixWorldInverse);let zt=ne.map.cameraPosition;zt!==void 0&&zt.setValue(M,B.setFromMatrixPosition(Rt.matrixWorld)),ht.logarithmicDepthBuffer&&ne.setValue(M,"logDepthBufFC",2/(Math.log(Rt.far+1)/Math.LN2)),(St.isMeshPhongMaterial||St.isMeshToonMaterial||St.isMeshLambertMaterial||St.isMeshBasicMaterial||St.isMeshStandardMaterial||St.isShaderMaterial)&&ne.setValue(M,"isOrthographic",Rt.isOrthographicCamera===!0),yt!==Rt&&(yt=Rt,On=!0,qi=!0)}if(Et.needsLights&&(yn.state.directionalShadowMap.length>0&&ne.setValue(M,"directionalShadowMap",yn.state.directionalShadowMap,et),yn.state.spotShadowMap.length>0&&ne.setValue(M,"spotShadowMap",yn.state.spotShadowMap,et),yn.state.pointShadowMap.length>0&&ne.setValue(M,"pointShadowMap",yn.state.pointShadowMap,et)),Tt.isSkinnedMesh){ne.setOptional(M,Tt,"bindMatrix"),ne.setOptional(M,Tt,"bindMatrixInverse");let zt=Tt.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),ne.setValue(M,"boneTexture",zt.boneTexture,et))}Tt.isBatchedMesh&&(ne.setOptional(M,Tt,"batchingTexture"),ne.setValue(M,"batchingTexture",Tt._matricesTexture,et),ne.setOptional(M,Tt,"batchingIdTexture"),ne.setValue(M,"batchingIdTexture",Tt._indirectTexture,et),ne.setOptional(M,Tt,"batchingColorTexture"),Tt._colorsTexture!==null&&ne.setValue(M,"batchingColorTexture",Tt._colorsTexture,et));let Yi=ye.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&Ge.update(Tt,ye,_n),(On||Et.receiveShadow!==Tt.receiveShadow)&&(Et.receiveShadow=Tt.receiveShadow,ne.setValue(M,"receiveShadow",Tt.receiveShadow)),(St.isMeshStandardMaterial||St.isMeshLambertMaterial||St.isMeshPhongMaterial)&&St.envMap===null&&Me.environment!==null&&(He.envMapIntensity.value=Me.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=(un===null&&((un=new Li(Bd,16,16,Xn,Ye)).name="DFG_LUT",un.minFilter=jt,un.magFilter=jt,un.wrapS=De,un.wrapT=De,un.generateMipmaps=!1,un.needsUpdate=!0),un)),On){if(ne.setValue(M,"toneMappingExposure",P.toneMappingExposure),Et.needsLights&&(function(zt,he){zt.ambientLightColor.needsUpdate=he,zt.lightProbe.needsUpdate=he,zt.directionalLights.needsUpdate=he,zt.directionalLightShadows.needsUpdate=he,zt.pointLights.needsUpdate=he,zt.pointLightShadows.needsUpdate=he,zt.spotLights.needsUpdate=he,zt.spotLightShadows.needsUpdate=he,zt.rectAreaLights.needsUpdate=he,zt.hemisphereLights.needsUpdate=he})(He,qi),Xe&&St.fog===!0&&vt.refreshFogUniforms(He,Xe),vt.refreshMaterialUniforms(He,St,Zt,Nt,L.state.transmissionRenderTarget[Rt.id]),Et.needsLights&&Et.lightProbeGrid){let zt=Et.lightProbeGrid;He.probesSH.value=zt.texture,He.probesMin.value.copy(zt.boundingBox.min),He.probesMax.value.copy(zt.boundingBox.max),He.probesResolution.value.copy(zt.resolution)}Pi.upload(M,Ya(Et),He,et)}if(St.isShaderMaterial&&St.uniformsNeedUpdate===!0&&(Pi.upload(M,Ya(Et),He,et),St.uniformsNeedUpdate=!1),St.isSpriteMaterial&&ne.setValue(M,"center",Tt.center),ne.setValue(M,"modelViewMatrix",Tt.modelViewMatrix),ne.setValue(M,"normalMatrix",Tt.normalMatrix),ne.setValue(M,"modelMatrix",Tt.matrixWorld),Tt.previousModelViewMatrix&&ne.setValue(M,"previousModelViewMatrix",Tt.previousModelViewMatrix),Rt.previousProjectionMatrix&&ne.setValue(M,"previousProjectionMatrix",Rt.previousProjectionMatrix),St.uniformsGroups!==void 0){let zt=St.uniformsGroups;for(let he=0,Ki=zt.length;he<Ki;he++){let Fn=zt[he];xi.update(Fn,_n),xi.bind(Fn,_n)}}return _n})(p,C,I,G,F);q.setMaterial(G,rt);let ut=I.index,xt=1;if(G.wireframe===!0){if(ut=fe.getWireframeAttribute(I),ut===void 0)return;xt=2}let Lt=I.drawRange,Ut=I.attributes.position,gt=Lt.start*xt,It=(Lt.start+Lt.count)*xt;tt!==null&&(gt=Math.max(gt,tt.start*xt),It=Math.min(It,(tt.start+tt.count)*xt)),ut!==null?(gt=Math.max(gt,0),It=Math.min(It,ut.count)):Ut!=null&&(gt=Math.max(gt,0),It=Math.min(It,Ut.count));let xe=It-gt;if(xe<0||xe===1/0)return;ln.setup(F,G,ct,I,ut);let ge,Jt=Ve;if(ut!==null&&(ge=Gt.get(ut),Jt=gn,Jt.setIndex(ge)),F.isMesh)G.wireframe===!0?(q.setLineWidth(G.wireframeLinewidth*wt()),Jt.setMode(M.LINES)):Jt.setMode(M.TRIANGLES);else if(F.isLine){let Rt=G.linewidth;Rt===void 0&&(Rt=1),q.setLineWidth(Rt*wt()),F.isLineSegments?Jt.setMode(M.LINES):F.isLineLoop?Jt.setMode(M.LINE_LOOP):Jt.setMode(M.LINE_STRIP)}else F.isPoints?Jt.setMode(M.POINTS):F.isSprite&&Jt.setMode(M.TRIANGLES);if(F.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Rt=F._multiDrawStarts,Me=F._multiDrawCounts,ye=F._multiDrawCount,St=ut?Gt.get(ut).bytesPerElement:1,Tt=H.get(G).currentProgram.getUniforms();for(let Xe=0;Xe<ye;Xe++)Tt.setValue(M,"_gl_DrawID",Xe),Jt.render(Rt[Xe]/St,Me[Xe])}else if(F.isInstancedMesh)Jt.renderInstances(gt,xe,F.count);else if(I.isInstancedBufferGeometry){let Rt=I._maxInstanceCount!==void 0?I._maxInstanceCount:1/0,Me=Math.min(I.instanceCount,Rt);Jt.renderInstances(gt,xe,Me)}else Jt.render(gt,xe)},this.compile=function(p,C,I=null){I===null&&(I=p),L=At.get(I),L.init(C),O.push(L),I.traverseVisible(function(F){F.isLight&&F.layers.test(C.layers)&&(L.pushLight(F),F.castShadow&&L.pushShadow(F))}),p!==I&&p.traverseVisible(function(F){F.isLight&&F.layers.test(C.layers)&&(L.pushLight(F),F.castShadow&&L.pushShadow(F))}),L.setupLights();let G=new Set;return p.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let tt=F.material;if(tt)if(Array.isArray(tt))for(let rt=0;rt<tt.length;rt++){let ct=tt[rt];ka(ct,I,F),G.add(ct)}else ka(tt,I,F),G.add(tt)}),L=O.pop(),G},this.compileAsync=function(p,C,I=null){let G=this.compile(p,C,I);return new Promise(F=>{function tt(){G.forEach(function(rt){H.get(rt).currentProgram.isReady()&&G.delete(rt)}),G.size!==0?setTimeout(tt,10):F(p)}lt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let ki=null;function Wa(){Mn.stop()}function $a(){Mn.start()}let Mn=new Qc;function Wi(p,C,I,G){if(p.visible===!1)return;if(p.layers.test(C.layers)){if(p.isGroup)I=p.renderOrder;else if(p.isLOD)p.autoUpdate===!0&&p.update(C);else if(p.isLightProbeGrid)L.pushLightProbeGrid(p);else if(p.isLight)L.pushLight(p),p.castShadow&&L.pushShadow(p);else if(p.isSprite){if(!p.frustumCulled||m.intersectsSprite(p)){G&&z.setFromMatrixPosition(p.matrixWorld).applyMatrix4(x);let tt=pe.update(p),rt=p.material;rt.visible&&D.push(p,tt,rt,I,z.z,null)}}else if((p.isMesh||p.isLine||p.isPoints)&&(!p.frustumCulled||m.intersectsObject(p))){let tt=pe.update(p),rt=p.material;if(G&&(p.boundingSphere!==void 0?(p.boundingSphere===null&&p.computeBoundingSphere(),z.copy(p.boundingSphere.center)):(tt.boundingSphere===null&&tt.computeBoundingSphere(),z.copy(tt.boundingSphere.center)),z.applyMatrix4(p.matrixWorld).applyMatrix4(x)),Array.isArray(rt)){let ct=tt.groups;for(let ut=0,xt=ct.length;ut<xt;ut++){let Lt=ct[ut],Ut=rt[Lt.materialIndex];Ut&&Ut.visible&&D.push(p,tt,Ut,I,z.z,Lt)}}else rt.visible&&D.push(p,tt,rt,I,z.z,null)}}let F=p.children;for(let tt=0,rt=F.length;tt<rt;tt++)Wi(F[tt],C,I,G)}function Xa(p,C,I,G){let{opaque:F,transmissive:tt,transparent:rt}=p;L.setupLightsView(I),R===!0&&te.setGlobalState(P.clippingPlanes,I),G&&q.viewport(Kt.copy(G)),F.length>0&&Si(F,C,I),tt.length>0&&Si(tt,C,I),rt.length>0&&Si(rt,C,I),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function ja(p,C,I,G){if((I.isScene===!0?I.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[G.id]===void 0){let Ut=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[G.id]=new le(1,1,{generateMipmaps:!0,type:Ut?Ye:an,minFilter:Pn,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let F=L.state.transmissionRenderTarget[G.id],tt=G.viewport||Kt;F.setSize(tt.z*P.transmissionResolutionScale,tt.w*P.transmissionResolutionScale);let rt=P.getRenderTarget(),ct=P.getActiveCubeFace(),ut=P.getActiveMipmapLevel();P.setRenderTarget(F),P.getClearColor(re),de=P.getClearAlpha(),de<1&&P.setClearColor(16777215,.5),P.clear(),J&&me.render(I);let xt=P.toneMapping;P.toneMapping=mn;let Lt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),L.setupLightsView(G),R===!0&&te.setGlobalState(P.clippingPlanes,G),Si(p,I,G),et.updateMultisampleRenderTarget(F),et.updateRenderTargetMipmap(F),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let gt=0,It=C.length;gt<It;gt++){let xe=C[gt],{object:ge,geometry:Jt,material:Rt,group:Me}=xe;if(Rt.side===rn&&ge.layers.test(G.layers)){let ye=Rt.side;Rt.side=We,Rt.needsUpdate=!0,qa(ge,I,G,Jt,Rt,Me),Rt.side=ye,Rt.needsUpdate=!0,Ut=!0}}Ut===!0&&(et.updateMultisampleRenderTarget(F),et.updateRenderTargetMipmap(F))}P.setRenderTarget(rt,ct,ut),P.setClearColor(re,de),Lt!==void 0&&(G.viewport=Lt),P.toneMapping=xt}function Si(p,C,I){let G=C.isScene===!0?C.overrideMaterial:null;for(let F=0,tt=p.length;F<tt;F++){let rt=p[F],{object:ct,geometry:ut,group:xt}=rt,Lt=rt.material;Lt.allowOverride===!0&&G!==null&&(Lt=G),ct.layers.test(I.layers)&&qa(ct,C,I,ut,Lt,xt)}}function qa(p,C,I,G,F,tt){p.onBeforeRender(P,C,I,G,F,tt),p.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,p.matrixWorld),p.normalMatrix.getNormalMatrix(p.modelViewMatrix),F.onBeforeRender(P,C,I,G,p,tt),F.transparent===!0&&F.side===rn&&F.forceSinglePass===!1?(F.side=We,F.needsUpdate=!0,P.renderBufferDirect(I,C,G,F,p,tt),F.side=ui,F.needsUpdate=!0,P.renderBufferDirect(I,C,G,F,p,tt),F.side=rn):P.renderBufferDirect(I,C,G,F,p,tt),p.onAfterRender(P,C,I,G,F,tt)}function Ti(p,C,I){C.isScene!==!0&&(C=it);let G=H.get(p),F=L.state.lights,tt=L.state.shadowsArray,rt=F.state.version,ct=Ee.getParameters(p,F.state,tt,C,I,L.state.lightProbeGridArray),ut=Ee.getProgramCacheKey(ct),xt=G.programs;G.environment=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,G.fog=C.fog;let Lt=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap;G.envMap=Dt.get(p.envMap||G.environment,Lt),G.envMapRotation=G.environment!==null&&p.envMap===null?C.environmentRotation:p.envMapRotation,xt===void 0&&(p.addEventListener("dispose",Ha),xt=new Map,G.programs=xt);let Ut=xt.get(ut);if(Ut!==void 0){if(G.currentProgram===Ut&&G.lightsStateVersion===rt)return Ka(p,ct),Ut}else ct.uniforms=Ee.getUniforms(p),K!==null&&p.isNodeMaterial&&K.build(p,I,ct),p.onBeforeCompile(ct,P),Ut=Ee.acquireProgram(ct,ut),xt.set(ut,Ut),G.uniforms=ct.uniforms;let gt=G.uniforms;return(!p.isShaderMaterial&&!p.isRawShaderMaterial||p.clipping===!0)&&(gt.clippingPlanes=te.uniform),Ka(p,ct),G.needsLights=(function(It){return It.isMeshLambertMaterial||It.isMeshToonMaterial||It.isMeshPhongMaterial||It.isMeshStandardMaterial||It.isShadowMaterial||It.isShaderMaterial&&It.lights===!0})(p),G.lightsStateVersion=rt,G.needsLights&&(gt.ambientLightColor.value=F.state.ambient,gt.lightProbe.value=F.state.probe,gt.directionalLights.value=F.state.directional,gt.directionalLightShadows.value=F.state.directionalShadow,gt.spotLights.value=F.state.spot,gt.spotLightShadows.value=F.state.spotShadow,gt.rectAreaLights.value=F.state.rectArea,gt.ltc_1.value=F.state.rectAreaLTC1,gt.ltc_2.value=F.state.rectAreaLTC2,gt.pointLights.value=F.state.point,gt.pointLightShadows.value=F.state.pointShadow,gt.hemisphereLights.value=F.state.hemi,gt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,gt.spotLightMatrix.value=F.state.spotLightMatrix,gt.spotLightMap.value=F.state.spotLightMap,gt.pointShadowMatrix.value=F.state.pointShadowMatrix),G.lightProbeGrid=L.state.lightProbeGridArray.length>0,G.currentProgram=Ut,G.uniformsList=null,Ut}function Ya(p){if(p.uniformsList===null){let C=p.currentProgram.getUniforms();p.uniformsList=Pi.seqWithValue(C.seq,p.uniforms)}return p.uniformsList}function Ka(p,C){let I=H.get(p);I.outputColorSpace=C.outputColorSpace,I.batching=C.batching,I.batchingColor=C.batchingColor,I.instancing=C.instancing,I.instancingColor=C.instancingColor,I.instancingMorph=C.instancingMorph,I.skinning=C.skinning,I.morphTargets=C.morphTargets,I.morphNormals=C.morphNormals,I.morphColors=C.morphColors,I.morphTargetsCount=C.morphTargetsCount,I.numClippingPlanes=C.numClippingPlanes,I.numIntersection=C.numClipIntersection,I.vertexAlphas=C.vertexAlphas,I.vertexTangents=C.vertexTangents,I.toneMapping=C.toneMapping}Mn.setAnimationLoop(function(p){ki&&ki(p)}),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(p){ki=p,ve.setAnimationLoop(p),p===null?Mn.stop():Mn.start()},ve.addEventListener("sessionstart",Wa),ve.addEventListener("sessionend",$a),this.render=function(p,C){if(C!==void 0&&C.isCamera!==!0)return void oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if($===!0)return;K!==null&&K.renderStart(p,C);let I=ve.enabled===!0&&ve.isPresenting===!0,G=Z!==null&&(N===null||I)&&Z.begin(P,N);if(p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(Z===null||Z.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(C),C=ve.getCamera()),p.isScene===!0&&p.onBeforeRender(P,p,C,N),L=At.get(p,O.length),L.init(C),L.state.textureUnits=et.getTextureUnits(),O.push(L),x.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),m.setFromProjectionMatrix(x,nr,C.reversedDepth),A=this.localClippingEnabled,R=te.init(this.clippingPlanes,A),D=Ht.get(p,E.length),D.init(),E.push(D),ve.enabled===!0&&ve.isPresenting===!0){let tt=P.xr.getDepthSensingMesh();tt!==null&&Wi(tt,C,-1/0,P.sortObjects)}Wi(p,C,0,P.sortObjects),D.finish(),P.sortObjects===!0&&D.sort($t,b,C.reversedDepth),J=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,J&&me.addToRenderList(D,p),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),R===!0&&te.beginShadows();let F=L.state.shadowsArray;if(ee.render(F,p,C),R===!0&&te.endShadows(),(G&&Z.hasRenderPass())===!1){let tt=D.opaque,rt=D.transmissive;if(L.setupLights(),C.isArrayCamera){let ct=C.cameras;if(rt.length>0)for(let ut=0,xt=ct.length;ut<xt;ut++)ja(tt,rt,p,ct[ut]);J&&me.render(p);for(let ut=0,xt=ct.length;ut<xt;ut++){let Lt=ct[ut];Xa(D,p,Lt,Lt.viewport)}}else rt.length>0&&ja(tt,rt,p,C),J&&me.render(p),Xa(D,p,C)}N!==null&&W===0&&(et.updateMultisampleRenderTarget(N),et.updateRenderTargetMipmap(N)),G&&Z.end(P),p.isScene===!0&&p.onAfterRender(P,p,C),ln.resetDefaultState(),dt=-1,yt=null,O.pop(),O.length>0?(L=O[O.length-1],et.setTextureUnits(L.state.textureUnits),R===!0&&te.setGlobalState(P.clippingPlanes,L.state.camera)):L=null,E.pop(),D=E.length>0?E[E.length-1]:null,K!==null&&K.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(p,C,I){let G=H.get(p);G.__autoAllocateDepthBuffer=p.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),H.get(p.texture).__webglTexture=C,H.get(p.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:I,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(p,C){let I=H.get(p);I.__webglFramebuffer=C,I.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(p,C=0,I=0){N=p,j=C,W=I;let G=null,F=!1,tt=!1;if(p){let rt=H.get(p);if(rt.__useDefaultFramebuffer!==void 0)return q.bindFramebuffer(M.FRAMEBUFFER,rt.__webglFramebuffer),Kt.copy(p.viewport),Ft.copy(p.scissor),Ct=p.scissorTest,q.viewport(Kt),q.scissor(Ft),q.setScissorTest(Ct),void(dt=-1);if(rt.__webglFramebuffer===void 0)et.setupRenderTarget(p);else if(rt.__hasExternalTextures)et.rebindTextures(p,H.get(p.texture).__webglTexture,H.get(p.depthTexture).__webglTexture);else if(p.depthBuffer){let xt=p.depthTexture;if(rt.__boundDepthTexture!==xt){if(xt!==null&&H.has(xt)&&(p.width!==xt.image.width||p.height!==xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(p)}}let ct=p.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(tt=!0);let ut=H.get(p).__webglFramebuffer;p.isWebGLCubeRenderTarget?(G=Array.isArray(ut[C])?ut[C][I]:ut[C],F=!0):G=p.samples>0&&et.useMultisampledRTT(p)===!1?H.get(p).__webglMultisampledFramebuffer:Array.isArray(ut)?ut[I]:ut,Kt.copy(p.viewport),Ft.copy(p.scissor),Ct=p.scissorTest}else Kt.copy(v).multiplyScalar(Zt).floor(),Ft.copy(y).multiplyScalar(Zt).floor(),Ct=V;if(I!==0&&(G=nt),q.bindFramebuffer(M.FRAMEBUFFER,G)&&q.drawBuffers(p,G),q.viewport(Kt),q.scissor(Ft),q.setScissorTest(Ct),F){let rt=H.get(p.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+C,rt.__webglTexture,I)}else if(tt){let rt=C;for(let ct=0;ct<p.textures.length;ct++){let ut=H.get(p.textures[ct]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+ct,ut.__webglTexture,I,rt)}}else if(p!==null&&I!==0){let rt=H.get(p.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,rt.__webglTexture,I)}dt=-1},this.readRenderTargetPixels=function(p,C,I,G,F,tt,rt,ct=0){if(!p||!p.isWebGLRenderTarget)return void oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=H.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&rt!==void 0&&(ut=ut[rt]),ut){q.bindFramebuffer(M.FRAMEBUFFER,ut);try{let xt=p.textures[ct],Lt=xt.format,Ut=xt.type;if(p.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+ct),!ht.textureFormatReadable(Lt))return void oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Ut))return void oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");C>=0&&C<=p.width-G&&I>=0&&I<=p.height-F&&M.readPixels(C,I,G,F,$e.convert(Lt),$e.convert(Ut),tt)}finally{let xt=N!==null?H.get(N).__webglFramebuffer:null;q.bindFramebuffer(M.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(p,C,I,G,F,tt,rt,ct=0){if(!p||!p.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=H.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&rt!==void 0&&(ut=ut[rt]),ut){if(C>=0&&C<=p.width-G&&I>=0&&I<=p.height-F){q.bindFramebuffer(M.FRAMEBUFFER,ut);let xt=p.textures[ct],Lt=xt.format,Ut=xt.type;if(p.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+ct),!ht.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,gt),M.bufferData(M.PIXEL_PACK_BUFFER,tt.byteLength,M.STREAM_READ),M.readPixels(C,I,G,F,$e.convert(Lt),$e.convert(Ut),0);let It=N!==null?H.get(N).__webglFramebuffer:null;q.bindFramebuffer(M.FRAMEBUFFER,It);let xe=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await cl(M,xe,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,gt),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,tt),M.deleteBuffer(gt),M.deleteSync(xe),tt}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(p,C=null,I=0){let G=Math.pow(2,-I),F=Math.floor(p.image.width*G),tt=Math.floor(p.image.height*G),rt=C!==null?C.x:0,ct=C!==null?C.y:0;et.setTexture2D(p,0),M.copyTexSubImage2D(M.TEXTURE_2D,I,0,0,rt,ct,F,tt),q.unbindTexture()},this.copyTextureToTexture=function(p,C,I=null,G=null,F=0,tt=0){let rt,ct,ut,xt,Lt,Ut,gt,It,xe,ge=p.isCompressedTexture?p.mipmaps[tt]:p.image;if(I!==null)rt=I.max.x-I.min.x,ct=I.max.y-I.min.y,ut=I.isBox3?I.max.z-I.min.z:1,xt=I.min.x,Lt=I.min.y,Ut=I.isBox3?I.min.z:0;else{let Ze=Math.pow(2,-F);rt=Math.floor(ge.width*Ze),ct=Math.floor(ge.height*Ze),ut=p.isDataArrayTexture?ge.depth:p.isData3DTexture?Math.floor(ge.depth*Ze):1,xt=0,Lt=0,Ut=0}G!==null?(gt=G.x,It=G.y,xe=G.z):(gt=0,It=0,xe=0);let Jt,Rt=$e.convert(C.format),Me=$e.convert(C.type);C.isData3DTexture?(et.setTexture3D(C,0),Jt=M.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(et.setTexture2DArray(C,0),Jt=M.TEXTURE_2D_ARRAY):(et.setTexture2D(C,0),Jt=M.TEXTURE_2D),q.activeTexture(M.TEXTURE0),q.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,C.flipY),q.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),q.pixelStorei(M.UNPACK_ALIGNMENT,C.unpackAlignment);let ye=q.getParameter(M.UNPACK_ROW_LENGTH),St=q.getParameter(M.UNPACK_IMAGE_HEIGHT),Tt=q.getParameter(M.UNPACK_SKIP_PIXELS),Xe=q.getParameter(M.UNPACK_SKIP_ROWS),$i=q.getParameter(M.UNPACK_SKIP_IMAGES);q.pixelStorei(M.UNPACK_ROW_LENGTH,ge.width),q.pixelStorei(M.UNPACK_IMAGE_HEIGHT,ge.height),q.pixelStorei(M.UNPACK_SKIP_PIXELS,xt),q.pixelStorei(M.UNPACK_SKIP_ROWS,Lt),q.pixelStorei(M.UNPACK_SKIP_IMAGES,Ut);let bi=p.isDataArrayTexture||p.isData3DTexture,ti=C.isDataArrayTexture||C.isData3DTexture;if(p.isDepthTexture){let Ze=H.get(p),Nn=H.get(C),cn=H.get(Ze.__renderTarget),Xi=H.get(Nn.__renderTarget);q.bindFramebuffer(M.READ_FRAMEBUFFER,cn.__webglFramebuffer),q.bindFramebuffer(M.DRAW_FRAMEBUFFER,Xi.__webglFramebuffer);for(let In=0;In<ut;In++)bi&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,H.get(p).__webglTexture,F,Ut+In),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,H.get(C).__webglTexture,tt,xe+In)),M.blitFramebuffer(xt,Lt,rt,ct,gt,It,rt,ct,M.DEPTH_BUFFER_BIT,M.NEAREST);q.bindFramebuffer(M.READ_FRAMEBUFFER,null),q.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(F!==0||p.isRenderTargetTexture||H.has(p)){let Ze=H.get(p),Nn=H.get(C);q.bindFramebuffer(M.READ_FRAMEBUFFER,at),q.bindFramebuffer(M.DRAW_FRAMEBUFFER,k);for(let cn=0;cn<ut;cn++)bi?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Ze.__webglTexture,F,Ut+cn):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Ze.__webglTexture,F),ti?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Nn.__webglTexture,tt,xe+cn):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Nn.__webglTexture,tt),F!==0?M.blitFramebuffer(xt,Lt,rt,ct,gt,It,rt,ct,M.COLOR_BUFFER_BIT,M.NEAREST):ti?M.copyTexSubImage3D(Jt,tt,gt,It,xe+cn,xt,Lt,rt,ct):M.copyTexSubImage2D(Jt,tt,gt,It,xt,Lt,rt,ct);q.bindFramebuffer(M.READ_FRAMEBUFFER,null),q.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else ti?p.isDataTexture||p.isData3DTexture?M.texSubImage3D(Jt,tt,gt,It,xe,rt,ct,ut,Rt,Me,ge.data):C.isCompressedArrayTexture?M.compressedTexSubImage3D(Jt,tt,gt,It,xe,rt,ct,ut,Rt,ge.data):M.texSubImage3D(Jt,tt,gt,It,xe,rt,ct,ut,Rt,Me,ge):p.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,tt,gt,It,rt,ct,Rt,Me,ge.data):p.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,tt,gt,It,ge.width,ge.height,Rt,ge.data):M.texSubImage2D(M.TEXTURE_2D,tt,gt,It,rt,ct,Rt,Me,ge);q.pixelStorei(M.UNPACK_ROW_LENGTH,ye),q.pixelStorei(M.UNPACK_IMAGE_HEIGHT,St),q.pixelStorei(M.UNPACK_SKIP_PIXELS,Tt),q.pixelStorei(M.UNPACK_SKIP_ROWS,Xe),q.pixelStorei(M.UNPACK_SKIP_IMAGES,$i),tt===0&&C.generateMipmaps&&M.generateMipmap(Jt),q.unbindTexture()},this.initRenderTarget=function(p){H.get(p).__webglFramebuffer===void 0&&et.setupRenderTarget(p)},this.initTexture=function(p){p.isCubeTexture?et.setTextureCube(p,0):p.isData3DTexture?et.setTexture3D(p,0):p.isDataArrayTexture||p.isCompressedArrayTexture?et.setTexture2DArray(p,0):et.setTexture2D(p,0),q.unbindTexture()},this.resetState=function(){j=0,W=0,N=null,q.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),n.unpackColorSpace=ce._getUnpackColorSpace()}},Be=class extends Ot{constructor(t,n){(n=n??{}).shared=n.shared!==void 0&&n.shared,super(t,n),this.readonly=!1}setReadonly(t){return this.readonly=t,this.hashProperties=this.readonly?["value"]:void 0,this}getReadonly(){return this.readonly}generate(t,n,e,i,a,r){e=t.getUUID(e??this.getUUID()),i=i??this.getType(t);let o=t.getNodeData(e);return this.getReadonly()&&this.generateReadonly!==void 0?this.generateReadonly(t,n,e,i,a,r):t.isShader("vertex")?(o.vertex||(o.vertex=t.createVertexUniform(i,this,a,r,this.getLabel())),t.format(o.vertex.name,i,n)):(o.fragment||(o.fragment=t.createFragmentUniform(i,this,a,r,this.getLabel())),t.format(o.fragment.name,i,n))}},Yt=class extends Be{constructor(t=0,n,e,i){super("c"),this.nodeType="Color",this.value=t instanceof qn?t:new qn(t||0,n,e,i)}setRGBA(t){this.value.setRGBA(t.r,t.g,t.b,t.a)}generate(t,n,e,i,a,r){e=t.getUUID(e??this.getUUID()),i=i??this.getType(t);let o=t.getNodeData(e),l=this.getReadonly()&&this.generateReadonly!==void 0;if(this.alpha){let c=this.alpha.build(t,"f");t.addFragmentNodeCode(`accumAlpha += ( 1.0 - accumAlpha ) * ${c};`)}return l?this.generateReadonly(t,n,e,i,a,r):t.isShader("vertex")?(o.vertex||(o.vertex=t.createVertexUniform(i,this,a,r,this.getLabel())),t.format(o.vertex.name,i,n)):(o.fragment||(o.fragment=t.createFragmentUniform(i,this,a,r,this.getLabel())),t.format(o.fragment.name,i,n))}generateReadonly(t,n,e,i,a,r){return t.format("vec3("+this.value.r+", "+this.value.g+", "+this.value.b+")",i,n)}},X=class extends Be{constructor(t){super("f"),this.nodeType="Float",this.value=t??0}generateReadonly(t,n,e,i,a,r){return t.format(this.value+(this.value%1?"":".0"),i,n)}},kt=class extends Be{constructor(t){super("i"),this.nodeType="Int",this.value=Math.floor(t??0)}generateReadonly(t,n,e,i,a,r){return t.format(this.value.toString(),i,n)}},Pe=class extends Be{constructor(t){super("b"),this.nodeType="Bool",this.value=t??!1}generateReadonly(t,n,e,i){return t.format(this.value?"true":"false",i,n)}},Rn=class extends Be{constructor(t=1,n){super("f[]"),this.nodeType="FloatArray",this.size=t,this.value=Array.isArray(n)?n:typeof n=="number"?new Array(t).fill(n):new Array(t).fill(0)}},xa=class extends Ot{constructor(t){super("v2",{shared:!1}),this.nodeType="UV",this.index=t??0}generate(t,n){t.requires.uv[this.index]=!0;let e=this.index>0?this.index:"",i=t.isShader("vertex")?"uv"+e:"vUv"+e;return t.format(i,this.getType(t),n)}};Fe.addKeyword("uv",function(){return new xa}),Fe.addKeyword("uv2",function(){return new xa(1)});var Di=3e3,Sa=3001,Vn=class extends Ot{constructor(t,n){super("v4"),this.nodeType="ColorSpace",this.input=t,this.method=n??Vn.LINEAR_TO_LINEAR,this.hashProperties=["method"]}static getEncodingComponents(t){switch(t){case Di:return["Linear"];case Sa:return["sRGB"];default:return[]}}generate(t,n){let e=this.input.build(t,"v4"),i=this.getType(t),a=Vn.Nodes[this.method],r=t.include(a);if(r===Vn.LINEAR_TO_LINEAR)return t.format(e,i,n);if(a.inputs?.length===2){let o=this.factor.build(t,"f");return t.format(r+"( "+e+", "+o+" )",i,n)}return t.format(r+"( "+e+" )",i,n)}fromEncoding(t){let n=Vn.getEncodingComponents(t);this.method="LinearTo"+n[0],this.factor=n[1]}fromDecoding(t){let n=Vn.getEncodingComponents(t);this.method=n[0]+"ToLinear",this.factor=n[1]}},on=Vn;on.Nodes={LinearToLinear:new Y(["vec4 LinearToLinear( in vec4 value ) {","	return value;","}"].join(`
`)),sRGBToLinear:new Y(["vec4 sRGBToLinear( in vec4 value ) {","	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.w );","}"].join(`
`)),LinearTosRGB:new Y(["vec4 LinearTosRGB( in vec4 value ) {","	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.w );","}"].join(`
`))},on.LINEAR_TO_LINEAR="LinearToLinear",on.SRGB_TO_LINEAR="sRGBToLinear",on.LINEAR_TO_SRGB="LinearTosRGB";var Vt=class extends Y{constructor(t="",n,e,i,a){super(t,a,i,e,n),this.nodeType="Expression"}},nn=class extends Be{constructor(t=new Bi,n,e,i){super("v4",{shared:!0}),this.nodeType="Texture",this.value=t,this.uv=n??new xa,this.bias=e,this.project=i!==void 0&&i}getTexture(t,n){return super.generate(t,n,this.value.uuid,"t")}generate(t,n){if(n==="sampler2D")return this.getTexture(t,n);let e,i,a=this.getTexture(t,n),r=this.uv.build(t,this.project?"v4":"v2"),o=this.bias?this.bias.build(t,"f"):void 0;o===void 0&&t.context.bias&&(o=t.context.bias.setTexture(this).build(t,"f")),e=this.project?"texture2DProj":o?"tex2DBias":"tex2D",i=o?e+"( "+a+", "+r+", "+o+" )":e+"( "+a+", "+r+" )";let l={include:t.isShader("vertex"),ignoreCache:!0},c=this.getType(t);return t.addContext(l),this.colorSpace=this.colorSpace??new on(new Vt("",c)),this.colorSpace.fromDecoding(t.getTextureEncodingFromMap(this.value)),this.colorSpace.input.parse(i),i=this.colorSpace.build(t,c),t.removeContext(),t.format(i,c,n)}},Ae=class extends Be{constructor(t=0,n){super("v2"),this.nodeType="Vector2",this.value=t instanceof _t?t:new _t(t,n)}get x(){return this.value.x}set x(t){this.value.x=t}get y(){return this.value.y}set y(t){this.value.y=t}generateReadonly(t,n,e,i,a,r){return t.format("vec2("+this.value.x+", "+this.value.y+")",i,n)}},Gd=/^([a-z_0-9]+)\s([a-z_0-9]+)\s?=?\s?(.*?)(;|$)/i,us=class extends Ot{constructor(t="",n){super(),this.src="",this.useDefine=!1,this.nodeType="Const",this.parse(t||us.PI,void 0,void 0,void 0,n)}getType(t){return t.getTypeByFormat(this.type)}parse(t,n,e,i,a){this.src=t||"";let r,o,l="",c=Gd.exec(t);this.useDefine=a??this.src.charAt(0)==="#",c&&c.length>1?(o=c[1],r=c[2],l=c[3]):(r=this.src,o="f"),this.name=r,this.type=o,this.value=l}build(t,n){if(n==="source"){if(this.value)return this.useDefine?"#define "+this.name+" "+this.value:"const "+this.type+" "+this.name+" = "+this.value+";";if(this.useDefine)return this.src}return t.include(this),t.format(this.name,this.getType(t),n)}generate(t,n,e,i,a){return t.format(this.name,this.getType(t),n)}},Bt=us;Bt.PI="PI",Bt.PI2="PI2",Bt.RECIPROCAL_PI="RECIPROCAL_PI",Bt.RECIPROCAL_PI2="RECIPROCAL_PI2",Bt.LOG2="LOG2",Bt.EPSILON="EPSILON";var Hd=new RegExp(`^structs*([a-z_0-9]+)s*{s*((.|
)*?)}`,"gim"),kd=new RegExp("s*(w*?)s*(w*?)(=|;)","gim"),ds=class extends Ot{constructor(t=""){super(),this.inputs=[],this.src="",this.nodeType="Struct",this.parse(t)}getType(t){return t.getTypeByFormat(this.name)}getInputByName(t){let n=this.inputs.length;for(;n--;)if(this.inputs[n].name===t)return this.inputs[n]}generate(t,n,e,i,a){return n==="source"?this.src+";":t.format("( "+this.src+" )",this.getType(t),n)}parse(t=""){this.src=t,this.inputs=[];let n=Hd.exec(t);if(n){let e,i=n[2];for(;e=kd.exec(i);)this.inputs.push({type:e[1],name:e[2]});this.name=n[1]}else this.name="";this.type=this.name}},uo=class extends Ot{constructor(t,n){super(),this.inputs=[],this.nodeType="FunctionCall",this.value=t,this.inputs=n??[]}getFunction(){return this.value}getType(t){return this.value.getType(t)}generate(t,n,e,i,a){i=this.getType(t);let r=this.value,o=r.build(t,n)+"( ",l=[];if(r.inputs){for(let c=0;c<r.inputs.length;c++){let u=r.inputs[c],s=this.inputs[c]||this.inputs[u.name];l.push(s.build(t,t.getTypeByFormat(u.type)))}o+=l.join(", ")+" )"}return t.format(o,i,n)}},fo=class{constructor(t){t=t??{},this.name=t.name,this.type=t.type,this.node=t.node,this.size=t.size,this.needsUpdate=t.needsUpdate}get value(){return this.node.value}set value(t){this.node.value=t}},ke=class extends Be{constructor(t=0,n,e){super("v3"),this.nodeType="Vector3",this.value=t instanceof Mt?t:new Mt(t,n,e)}get x(){return this.value.x}set x(t){this.value.x=t}get y(){return this.value.y}set y(t){this.value.y=t}get z(){return this.value.z}set z(t){this.value.z=t}generateReadonly(t,n,e,i,a,r){return t.format("vec3("+this.value.x+", "+this.value.y+", "+this.value.z+")",i,n)}},hn=class extends Be{constructor(t){super("v4"),this.nodeType="Vector4",this.value=t instanceof qn?t:new qn(t.r,t.g,t.b,t.a)}generateReadonly(t,n,e,i,a,r){return t.format("vec4("+this.value.r+", "+this.value.g+", "+this.value.b+", "+this.value.a+")",i,n)}},fs=class extends Ot{constructor(t,n,e=fs.ADD){super(),this.nodeType="Operator",this.type=t.type,this.a=t,this.b=n,this.op=e}getType(t){let n=this.a.getType(t),e=this.b.getType(t);return t.isTypeMatrix(n)?"v4":t.getTypeLength(e)>t.getTypeLength(n)?e:n}generate(t,n){let e=this.getType(t);this.type=e;let i=this.a.build(t,e),a=this.b.build(t,e);return t.format("( "+i+" "+this.op+" "+a+" )",e,n)}},Oe=fs;Oe.ADD="+",Oe.SUB="-",Oe.MUL="*",Oe.DIV="/";var Wt=class extends Ot{constructor(t,n=Wt.ABS,e,i){super(),this.nodeType="Math",this.a=t,typeof n!="string"?this.b=n:i=n,typeof e!="string"?this.c=e:i=e,this.method=i,this.hashProperties=["method"]}getNumInputs(t){switch(this.method){case Wt.MIX:case Wt.CLAMP:case Wt.REFRACT:case Wt.SMOOTHSTEP:case Wt.FACEFORWARD:return 3;case Wt.MIN:case Wt.MAX:case Wt.MOD:case Wt.STEP:case Wt.REFLECT:case Wt.DISTANCE:case Wt.DOT:case Wt.CROSS:case Wt.POW:return 2;default:return 1}}getInputType(t){let n=t.getTypeLength(this.a.getType(t)),e=this.b?t.getTypeLength(this.b.getType(t)):0,i=this.c?t.getTypeLength(this.c.getType(t)):0;return n>e&&n>i?this.a.getType(t):e>i?this.b.getType(t):this.c.getType(t)}getType(t){switch(this.method){case Wt.LENGTH:case Wt.DISTANCE:case Wt.DOT:return"f";case Wt.CROSS:return"v3"}return this.getInputType(t)}generate(t,n){let e,i,a,r=this.a?t.getTypeLength(this.a.getType(t)):0,o=this.b?t.getTypeLength(this.b.getType(t)):0,l=this.c?t.getTypeLength(this.c.getType(t)):0,c=this.getInputType(t),u=this.getType(t);switch(this.type=u,this.method){case Wt.NEGATE:return t.format("( -"+this.a.build(t,c)+" )",c,n);case Wt.INVERT:return t.format("( 1.0 - "+this.a.build(t,c)+" )",c,n);case Wt.CROSS:e=this.a.build(t,"v3"),i=this.b.build(t,"v3");break;case Wt.STEP:e=this.a.build(t,r===1?"f":c),i=this.b.build(t,c);break;case Wt.MIN:case Wt.MAX:case Wt.MOD:e=this.a.build(t,c),i=this.b.build(t,o===1?"f":c);break;case Wt.REFRACT:e=this.a.build(t,c),i=this.b.build(t,c),a=this.c.build(t,"f");break;case Wt.MIX:e=this.a.build(t,c),i=this.b.build(t,c),a=this.c.build(t,l===1?"f":c);break;default:e=this.a.build(t,c),this.b&&(i=this.b.build(t,c)),this.c&&(a=this.c.build(t,c))}let s=[];s.push(e),i&&s.push(i),a&&s.push(a);let h=this.getNumInputs(t);if(s.length!==h)throw Error(`Arguments not match used in "${this.method}". Require ${h}, currently ${s.length}.`);return t.format(this.method+"( "+s.join(", ")+" )",u,n)}},bt=Wt;bt.RAD="radians",bt.DEG="degrees",bt.EXP="exp",bt.EXP2="exp2",bt.LOG="log",bt.LOG2="log2",bt.SQRT="sqrt",bt.INV_SQRT="inversesqrt",bt.FLOOR="floor",bt.CEIL="ceil",bt.NORMALIZE="normalize",bt.FRACT="fract",bt.SATURATE="saturate",bt.SIN="sin",bt.COS="cos",bt.TAN="tan",bt.ASIN="asin",bt.ACOS="acos",bt.ARCTAN="atan",bt.ABS="abs",bt.SIGN="sign",bt.LENGTH="length",bt.NEGATE="negate",bt.INVERT="invert",bt.MIN="min",bt.MAX="max",bt.MOD="mod",bt.STEP="step",bt.REFLECT="reflect",bt.DISTANCE="distance",bt.DOT="dot",bt.CROSS="cross",bt.POW="pow",bt.MIX="mix",bt.CLAMP="clamp",bt.REFRACT="refract",bt.SMOOTHSTEP="smoothstep",bt.FACEFORWARD="faceforward";var oi=class extends Ot{constructor(t,n,e){super("v4"),this.nodeType="TextureCubeUV",this.value=t,this.uv=n,this.bias=e}bilinearCubeUV(t,n,e,i){let a=new uo(oi.Nodes.bilinearCubeUV,[n,e,i]);this.colorSpaceTL=this.colorSpaceTL??new on(new Vt("","v4")),this.colorSpaceTL.fromDecoding(t.getTextureEncodingFromMap(this.value.value)),this.colorSpaceTL.input.parse(a.build(t)+".tl"),this.colorSpaceTR=this.colorSpaceTR??new on(new Vt("","v4")),this.colorSpaceTR.fromDecoding(t.getTextureEncodingFromMap(this.value.value)),this.colorSpaceTR.input.parse(a.build(t)+".tr"),this.colorSpaceBL=this.colorSpaceBL??new on(new Vt("","v4")),this.colorSpaceBL.fromDecoding(t.getTextureEncodingFromMap(this.value.value)),this.colorSpaceBL.input.parse(a.build(t)+".bl"),this.colorSpaceBR=this.colorSpaceBR??new on(new Vt("","v4")),this.colorSpaceBR.fromDecoding(t.getTextureEncodingFromMap(this.value.value)),this.colorSpaceBR.input.parse(a.build(t)+".br");let r={include:t.isShader("vertex"),ignoreCache:!0};t.addContext(r),this.colorSpaceTLExp=new Vt(this.colorSpaceTL.build(t,"v4"),"v4"),this.colorSpaceTRExp=new Vt(this.colorSpaceTR.build(t,"v4"),"v4"),this.colorSpaceBLExp=new Vt(this.colorSpaceBL.build(t,"v4"),"v4"),this.colorSpaceBRExp=new Vt(this.colorSpaceBR.build(t,"v4"),"v4"),t.removeContext();let o=new Vt("mix( mix( cubeUV_TL, cubeUV_TR, cubeUV.f.x ), mix( cubeUV_BL, cubeUV_BR, cubeUV.f.x ), cubeUV.f.y )","v4");return o.keywords.cubeUV_TL=this.colorSpaceTLExp,o.keywords.cubeUV_TR=this.colorSpaceTRExp,o.keywords.cubeUV_BL=this.colorSpaceBLExp,o.keywords.cubeUV_BR=this.colorSpaceBRExp,o.keywords.cubeUV=a,o}generate(t,n){if(t.isShader("fragment")){let e=this.uv,i=this.bias||t.context.roughness,a=new uo(oi.Nodes.roughnessToMip,[i]),r=new bt(a,oi.Nodes.m0,oi.Nodes.cubeUV_maxMipLevel,bt.CLAMP),o=new bt(r,bt.FLOOR),l=new bt(r,bt.FRACT),c=this.bilinearCubeUV(t,this.value,e,o),u=this.bilinearCubeUV(t,this.value,e,new Oe(o,new X(1).setReadonly(!0),Oe.ADD)),s=new bt(c,u,l,bt.MIX);return t.format(s.build(t),"v4",n)}return console.warn("TextureCubeUVNode is not compatible with "+t.shader+" shader."),t.format("vec4( 0.0 )",this.getType(t),n)}},Ta=oi;Ta.Nodes=(function(){let t=new ds(`struct TextureCubeUVData {
			vec4 tl;
			vec4 tr;
			vec4 br;
			vec4 bl;
			vec2 f;
		}`),n=new Bt("float cubeUV_maxMipLevel 8.0",!0),e=new Bt("float cubeUV_minMipLevel 4.0",!0),i=new Bt("float cubeUV_maxTileSize 256.0",!0),a=new Bt("float cubeUV_minTileSize 16.0",!0),r=new Y(`float getFace(vec3 direction) {
				vec3 absDirection = abs(direction);
				float face = -1.0;
				if (absDirection.x > absDirection.z) {
					if (absDirection.x > absDirection.y)
						face = direction.x > 0.0 ? 0.0 : 3.0;
					else
						face = direction.y > 0.0 ? 1.0 : 4.0;
				} else {
					if (absDirection.z > absDirection.y)
						face = direction.z > 0.0 ? 2.0 : 5.0;
					else
						face = direction.y > 0.0 ? 1.0 : 4.0;
				}
				return face;
		}`);r.useKeywords=!1;let o=new Y(`vec2 getUV(vec3 direction, float face) {
				vec2 uv;
				if (face == 0.0) {
					uv = vec2(direction.z, direction.y) / abs(direction.x); 
				} else if (face == 1.0) {
					uv = vec2(-direction.x, -direction.z) / abs(direction.y); 
				} else if (face == 2.0) {
					uv = vec2(-direction.x, direction.y) / abs(direction.z); 
				} else if (face == 3.0) {
					uv = vec2(-direction.z, direction.y) / abs(direction.x); 
				} else if (face == 4.0) {
					uv = vec2(-direction.x, direction.z) / abs(direction.y); 
				} else {
					uv = vec2(direction.x, direction.y) / abs(direction.z); 
				}
				return 0.5 * (uv + 1.0);
		}`);o.useKeywords=!1;let l=new Y(`TextureCubeUVData bilinearCubeUV(sampler2D envMap, vec3 direction, float mipInt) {
			float face = getFace(direction);
			float filterInt = max(cubeUV_minMipLevel - mipInt, 0.0);
			mipInt = max(mipInt, cubeUV_minMipLevel);
			float faceSize = exp2(mipInt);
			float texelSize = 1.0 / (3.0 * cubeUV_maxTileSize);
			vec2 uv = getUV(direction, face) * (faceSize - 1.0);
			vec2 f = fract(uv);
			uv += 0.5 - f;
			if (face > 2.0) {
				uv.y += faceSize;
				face -= 3.0;
			}
			uv.x += face * faceSize;
			if(mipInt < cubeUV_maxMipLevel){
				uv.y += 2.0 * cubeUV_maxTileSize;
			}
			uv.y += filterInt * 2.0 * cubeUV_minTileSize;
			uv.x += 3.0 * max(0.0, cubeUV_maxTileSize - 2.0 * faceSize);
			uv *= texelSize;
			vec4 tl = texture2D(envMap, uv);
			uv.x += texelSize;
			vec4 tr = texture2D(envMap, uv);
			uv.y += texelSize;
			vec4 br = texture2D(envMap, uv);
			uv.x -= texelSize;
			vec4 bl = texture2D(envMap, uv);
			return TextureCubeUVData( tl, tr, br, bl, f );
		}`,[t,r,o,n,e,i,a]);l.useKeywords=!1;let c=new Bt("float r0 1.0",!0),u=new Bt("float v0 0.339",!0),s=new Bt("float m0 -2.0",!0),h=new Bt("float r1 0.8",!0),S=new Bt("float v1 0.276",!0),g=new Bt("float m1 -1.0",!0),T=new Bt("float r4 0.4",!0),d=new Bt("float v4 0.046",!0),w=new Bt("float m4 2.0",!0),f=new Bt("float r5 0.305",!0),_=new Bt("float v5 0.016",!0),U=new Bt("float m5 3.0",!0),D=new Bt("float r6 0.21",!0),L=new Bt("float v6 0.0038",!0),E=new Bt("float m6 4.0",!0);return{bilinearCubeUV:l,roughnessToMip:new Y(`float roughnessToMip(float roughness) {
			float mip = 0.0;
			if (roughness >= r1) {
				mip = (r0 - roughness) * (m1 - m0) / (r0 - r1) + m0;
			} else if (roughness >= r4) {
				mip = (r1 - roughness) * (m4 - m1) / (r1 - r4) + m1;
			} else if (roughness >= r5) {
				mip = (r4 - roughness) * (m5 - m4) / (r4 - r5) + m4;
			} else if (roughness >= r6) {
				mip = (r5 - roughness) * (m6 - m5) / (r5 - r6) + m5;
			} else {
				mip = -2.0 * log2(1.16 * roughness);// 1.16 = 1.79^0.25
			}
			return mip;
		}`,[c,u,s,h,S,g,T,d,w,f,_,U,D,L,E]),m0:s,cubeUV_maxMipLevel:n}})();var Gn=class extends Ot{constructor(t){super("v3"),this.nodeType="Normal",this.scope=t??Gn.VIEW}getShared(){return this.scope===Gn.WORLD}build(t,n,e,i){let a=t.context[this.scope+"Normal"];return a?a.build(t,n,e,i):super.build(t,n,e)}generate(t,n,e,i,a){let r;switch(this.scope){case Gn.VIEW:r=t.isShader("vertex")?"transformedNormal":"geometryNormal";break;case Gn.LOCAL:t.isShader("vertex")?r="objectNormal":(t.requires.normal=!0,r="vObjectNormal");break;case Gn.WORLD:t.isShader("vertex")?r="inverseTransformDirection( transformedNormal, viewMatrix ).xyz":(t.requires.worldNormal=!0,r="vWNormal")}return t.format(r,this.getType(t),n)}},Ie=Gn;Ie.LOCAL="local",Ie.WORLD="world",Ie.VIEW="view",Ie.NORMAL="normal",Fe.addKeyword("viewNormal",function(){return new Ie(Ie.VIEW)}),Fe.addKeyword("localNormal",function(){return new Ie(Ie.NORMAL)}),Fe.addKeyword("worldNormal",function(){return new Ie(Ie.WORLD)});var dn=class extends Ot{constructor(t){super("v3"),this.nodeType="Position",this.scope=t??dn.LOCAL}getType(){return this.scope===dn.PROJECTION?"v4":this.type}getShader(){switch(this.scope){case dn.LOCAL:case dn.WORLD:return!1}return!0}generate(t,n,e,i,a){let r;switch(this.scope){case dn.LOCAL:t.isShader("vertex")?r="transformed":(t.requires.position=!0,r="vPosition");break;case dn.WORLD:if(t.isShader("vertex"))return"( modelMatrix * vec4( transformed, 1.0 ) ).xyz";t.requires.worldPosition=!0,r="vWPosition";break;case dn.VIEW:r=t.isShader("vertex")?"-mvPosition.xyz":"vViewPosition";break;case dn.PROJECTION:r=t.isShader("vertex")?"( projectionMatrix * modelViewMatrix * vec4( position, 1.0 ) )":"vec4( 0.0 )"}return t.format(r,this.getType(),n)}},qe=dn;qe.LOCAL="local",qe.WORLD="world",qe.VIEW="view",qe.PROJECTION="projection",Fe.addKeyword("position",function(){return new qe}),Fe.addKeyword("worldPosition",function(){return new qe(qe.WORLD)}),Fe.addKeyword("viewPosition",function(){return new qe(qe.VIEW)});var Je=class extends Ot{constructor(t){super("v3"),this.nodeType="Reflect",this.scope=t??Je.CUBE}getUnique(t){return!t.context.viewNormal}getType(){return this.scope===Je.SPHERE?"v2":this.type}generate(t,n){let e=this.getUnique(t);if(t.isShader("fragment")){let i;switch(this.scope){case Je.VECTOR:{let a=new Ie(Ie.VIEW),r=t.context.roughness,o=a.build(t,"v3"),l=new qe(qe.VIEW).build(t,"v3"),c=r?r.build(t,"f"):void 0,u=`reflect( -normalize( ${l} ), ${o} )`;c&&(u=`normalize( mix( ${u}, ${o}, ${c} * ${c} ) )`);let s=`inverseTransformDirection( ${u}, viewMatrix )`;e?(t.addNodeCode(`vec3 reflectVec = ${s};`),i="reflectVec"):i=s;break}case Je.CUBE:{let a=new Je(Je.VECTOR).build(t,"v3"),r="vec3( -"+a+".x, "+a+".yz )";e?(t.addNodeCode(`vec3 reflectCubeVec = ${r};`),i="reflectCubeVec"):i=r;break}case Je.SPHERE:{let a="normalize( ( viewMatrix * vec4( "+new Je(Je.VECTOR).build(t,"v3")+", 0.0 ) ).xyz + vec3( 0.0, 0.0, 1.0 ) ).xy * 0.5 + 0.5";e?(t.addNodeCode(`vec2 reflectSphereVec = ${a};`),i="reflectSphereVec"):i=a;break}}return t.format(i,this.getType(),n)}return console.warn("ReflectNode is not compatible with "+t.shader+" shader."),t.format("vec3( 0.0 )",this.type,n)}},$n=Je;$n.CUBE="cube",$n.SPHERE="sphere",$n.VECTOR="vector";var Wd=class extends Ot{constructor(t=new nn,n,e){super("v4"),this.nodeType="TextureCube",this.value=t,this.radianceNode=new Ta(this.value,n??new $n($n.VECTOR),e),this.irradianceNode=new Ta(this.value,new Ie(Ie.WORLD),new X(1).setReadonly(!0))}generate(t,n){return t.isShader("fragment")?(t.require("irradiance"),t.context.bias&&t.context.bias.setTexture(this.value),(t.slot==="irradiance"?this.irradianceNode:this.radianceNode).build(t,n)):(console.warn("TextureCubeNode is not compatible with "+t.shader+" shader."),t.format("vec4( 0.0 )",this.getType(t),n))}},$d=class extends Be{constructor(t=new Da,n,e){super("v4",{shared:!0}),this.nodeType="CubeTexture",this.value=t,this.uv=n??new $n,this.bias=e}getTexture(t,n){return super.generate(t,n,this.value.uuid,"tc")}generate(t,n){if(n==="samplerCube")return this.getTexture(t,n);let e,i=this.getTexture(t,n),a=this.uv?.build(t,"v3"),r=this.bias?this.bias.build(t,"f"):void 0;r===void 0&&t.context.bias&&(r=t.context.bias.setTexture(this).build(t,"f")),e=r?"texCubeBias( "+i+", "+a+", "+r+" )":"texCube( "+i+", "+a+" )";let o={include:t.isShader("vertex"),ignoreCache:!0},l=this.getType(t);return t.addContext(o),this.colorSpace=this.colorSpace??new on(new Vt("",l)),this.colorSpace.fromDecoding(t.getTextureEncodingFromMap(this.value)),this.colorSpace.input.parse(e),e=this.colorSpace.build(t,l),t.removeContext(),t.format(e,l,n)}},po=["x","y","z","w"],Xd=["float","vec2","vec3","vec4"],jd={float:"f",vec2:"v2",vec3:"v3",vec4:"v4",mat4:"v4",int:"i",bool:"b","float[]":"f[]","vec4[]":"v4[]"},qd={t:"sampler2D",tc:"samplerCube",b:"bool",i:"int",f:"float",c:"vec3",v2:"vec2",v3:"vec3",v4:"vec4",m3:"mat3",m4:"mat4","f[]":"float[]","v4[]":"vec4[]"},ps=class{constructor(){this.includes={consts:{},functions:{},structs:{}},this.cache="",this.slot="",this.shader="",this.context={},this.needsJitter=!0,this.getIncludesCode=(function(){function t(n,e){return n.deps.length-e.deps.length}return function(n,e){let i=this.getIncludes(n,e);if(!i)return"";let a="";i=i.sort(t);for(let r=0;r<i.length;r++)i[r].src&&(a+=i[r].src+`
`);return a}})(),this.slots=[],this.caches=[],this.contexts=[],this.keywords={},this.nodeData={},this.fragmentVariables={},this.fragmentParsVariables={},this.vertexParsVariables={},this.requires={uv:[],color:[],transparent:!1,irradiance:!1,position:!1,worldPosition:!1,normal:!1,worldNormal:!1,vWorldViewDir:!1,modelMatrix:!1,viewMatrix:!1,projectionMatrix:!1},this.includes={consts:[],functions:[],structs:[]},this.attributes={},this.prefixCode=["#ifdef TEXTURE_LOD_EXT","	#define texCube(a, b) textureCube(a, b)","	#define texCubeBias(a, b, c) textureCubeLodEXT(a, b, c)","	#define tex2D(a, b) texture2D(a, b)","	#define tex2DBias(a, b, c) texture2DLodEXT(a, b, c)","#else","	#define texCube(a, b) textureCube(a, b)","	#define texCubeBias(a, b, c) textureCube(a, b, c)","	#define tex2D(a, b) texture2D(a, b)","	#define tex2DBias(a, b, c) texture2D(a, b, c)","#endif",`
			
			#define SPE_BLENDING_NORMAL 0
			#define SPE_BLENDING_MULTIPLY 1
			#define SPE_BLENDING_SCREEN 2
			#define SPE_BLENDING_OVERLAY 3

			vec3 spe_normalBlend( vec3 a, vec3 b, float alpha ) {
				return mix( a, b, alpha );
			}

			vec3 spe_multiplyBlend( vec3 a, vec3 b, float alpha ) {
				return mix( a, a * b, alpha );
			}

			vec3 spe_screenBlend( vec3 a, vec3 b, float alpha ) {
				vec3 tmp = 1.0 - ( 1.0 - a ) * ( 1.0 - b );
				return mix( a, tmp, alpha );
			}

			vec3 spe_overlayBlend( vec3 a, vec3 b, float alpha ) {
				vec3 tmp = mix( 1. - 2. * (1. - a) * (1. - b), 2. * a * b, step( a, vec3(.5) ) );
				return clamp( mix( a, tmp, alpha ), 0.0, 1.0 );
			}

			vec3 spe_blend( vec3 a, vec3 b, float alpha, int mode ) {
				if ( mode == SPE_BLENDING_NORMAL ) return spe_normalBlend( a, b, alpha );
				else if ( mode == SPE_BLENDING_MULTIPLY ) return spe_multiplyBlend( a, b, alpha );
				else if ( mode == SPE_BLENDING_SCREEN ) return spe_screenBlend( a, b, alpha );
				else if ( mode == SPE_BLENDING_OVERLAY ) return spe_overlayBlend( a, b, alpha );
				return vec3( 1.0 );
			}
			`,"#include <packing>","#include <common>"].join(`
`),this.parsCode={vertex:["float neighbor_offset = 0.0001;",""].join(`
`),fragment:["float accumAlpha = 0.0;",`void accumulateAlpha(float alpha) {
					accumAlpha += (1.0 - accumAlpha) * alpha;
				}`,""].join(`
`)},this.code={vertex:"",fragment:""},this.nodeCode={vertex:"",fragment:""},this.resultCode={vertex:"",fragment:""},this.finalCode={vertex:"",fragment:""},this.inputs={uniforms:{list:[],vertex:[],fragment:[]},arrayUniforms:{list:[],vertex:[],fragment:[]},vars:{varying:[],vertex:[],fragment:[]}},this.defines={},this.uniforms={},this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.updaters=[],this.nodes=[],this.analyzing=!1}build(t,n){this.addVertexParsCode(`
uniform int frameIndex;
uniform vec2 resolution;
uniform mat4 previousModelViewMatrix;
uniform mat4 previousProjectionMatrix;

varying vec4 vCurrentPosition;
varying vec4 vPreviousPosition;
`),this.addFragmentParsCode(`
layout(location = 1) out vec4 gVelocity;

uniform int frameIndex;
uniform vec2 resolution;
// Transparent depth ordering (COM-1866): 0 for the color draw (the legacy
// "discard fully transparent pixels"), TRANSPARENT_DEPTH_ALPHA_CUTOFF on a
// material's depth twin — see materials/depthPrepass.ts.
uniform float alphaDiscardCutoff;
// The fragment alpha before the material's opacity (alphaOverride), which is
// what the cutoff judges: the lighting nodes set it right before applying the
// opacity. Negative while unset (no opacity on this material).
float speAlphaBeforeOpacity = -1.0;

varying vec4 vCurrentPosition;
varying vec4 vPreviousPosition;

const vec2 haltonSequence[16] = vec2[16](
vec2( 0.000000,-0.333334),
vec2(-0.500000, 0.333334),
vec2( 0.500000,-0.777778),
vec2(-0.750000,-0.111112),
vec2( 0.250000, 0.555556),
vec2(-0.250000,-0.555556),
vec2( 0.750000, 0.111112),
vec2(-0.875000, 0.777778),
vec2(0.125000, -0.925926),
vec2(-0.375000, -0.259260),
vec2(0.625000, 0.407408),
vec2(-0.625000, -0.703704),
vec2(0.375000, -0.037038),
vec2(-0.125000, 0.629630),
vec2(0.875000, -0.481482),
vec2(-0.937500, 0.185186));

vec2 vogelDiskSample(int sampleIndex, int sampleCount, float angle) {
  const float goldenAngle = 2.399963f; // radians
  float r = sqrt(float(sampleIndex) + 0.5f) / sqrt(float(sampleCount));
  float theta = float(sampleIndex) * goldenAngle + angle;
  float sine = sin(theta);
  float cosine = cos(theta);
  return vec2(cosine, sine) * r;
}

// Derived from the interleaved gradient function from Jimenez 2014 http:goo.gl/eomGso
float getNoiseInterleavedGradient(vec2 screenPos) {
    vec3 magic = vec3(0.06711056f, 0.00583715f, 52.9829189f);
    return fract(magic.z * fract(dot(screenPos, magic.xy)));
}

`),this.mergeUniform({alphaDiscardCutoff:new X(0)}),this.buildShader("vertex",t),this.buildShader("fragment",n);for(let e=0;e<this.requires.uv.length;e++)if(this.requires.uv[e]){let i=e>0?e:"";this.addVaryCode("varying vec2 vUv"+i+";"),e>0&&this.addVertexParsCode(`#ifndef USE_UV${e}
attribute vec2 uv${e};
#endif`),this.addVertexFinalCode("vUv"+i+" = uv"+i+";")}return this.requires.color[0]&&(this.addVaryCode("varying vec4 vColor;"),this.addVertexFinalCode(`
				#if defined( USE_COLOR_ALPHA )
					vColor = color;
				#elif defined( USE_COLOR )
					vColor = vec4( color, 1.0 );
				#else
					vColor = vec4( 1.0 );
				#endif
			`)),this.requires.color[1]&&(this.addVaryCode("varying vec4 vColor2;"),this.addVertexParsCode("attribute vec4 color2;"),this.addVertexFinalCode("vColor2 = color2;")),this.requires.position&&(this.addVaryCode("varying vec3 vPosition;"),this.addVertexFinalCode("vPosition = transformed;")),this.requires.worldPosition,this.requires.normal&&(this.addVaryCode("varying vec3 vObjectNormal;"),this.addVertexFinalCode(`
				#ifndef SHAPEBLEND 
					vObjectNormal = normal;
				#else
					vObjectNormal = objectNormal;
				#endif
			`)),this.requires.modelMatrix&&this.addFragmentParsCode("uniform mat4 modelMatrix;"),this.requires.viewMatrix&&this.addFragmentParsCode("uniform mat4 viewMatrix;"),this.requires.projectionMatrix&&this.addFragmentParsCode("uniform mat4 projectionMatrix;"),this.requires.worldNormal&&(this.addVaryCode("varying vec3 vWNormal;"),this.addVertexFinalCode("vWNormal = inverseTransformDirection( transformedNormal, viewMatrix ).xyz;")),this.requires.vWorldViewDir&&(this.addVaryCode("varying vec3 vWorldViewDir;"),this.addVertexFinalCode("vWorldViewDir = isPerspectiveMatrix( projectionMatrix ) ?  ( (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition ) : vec3( -viewMatrix[0][2], -viewMatrix[1][2], -viewMatrix[2][2] );")),this.needsJitter&&(this.addVertexFinalCode(`

const vec2 haltonSequence[16] = vec2[16](
vec2( 0.000000,-0.333334),
vec2(-0.500000, 0.333334),
vec2( 0.500000,-0.777778),
vec2(-0.750000,-0.111112),
vec2( 0.250000, 0.555556),
vec2(-0.250000,-0.555556),
vec2( 0.750000, 0.111112),
vec2(-0.875000, 0.777778),
vec2(0.125000, -0.925926),
vec2(-0.375000, -0.259260),
vec2(0.625000, 0.407408),
vec2(-0.625000, -0.703704),
vec2(0.375000, -0.037038),
vec2(-0.125000, 0.629630),
vec2(0.875000, -0.481482),
vec2(-0.937500, 0.185186));


vec2 offset = haltonSequence[frameIndex];
offset.x /= resolution.x;
offset.y /= resolution.y;

vec4 currentPosition = gl_Position;
vec4 currentPositionJittered = currentPosition + (vec4(offset.x, offset.y, 0.0, 0.0) * currentPosition.w);



vCurrentPosition = currentPosition;
vec4 previousLocalPosition = vec4(transformed, 1.0);
#ifdef USE_INSTANCING



previousLocalPosition = instanceMatrix * previousLocalPosition;
#endif
vPreviousPosition = previousProjectionMatrix * previousModelViewMatrix * previousLocalPosition;
#ifdef OUTLINE_COMPENSATION
vPreviousPosition.xy += OUTLINE_COMPENSATION;
#endif
gl_Position = currentPositionJittered;

`),this.addFragmentFinalCode(`
vec2 oldPos = vPreviousPosition.xy;
    oldPos /= vPreviousPosition.w;
    oldPos.xy = (oldPos.xy+1.)/2.0;

vec2 newPos = vCurrentPosition.xy;
    newPos /= vCurrentPosition.w;
    newPos.xy = (newPos.xy+1.)/2.0;

vec2 velocity = (newPos - oldPos);

// Discard fully transparent pixels (color draw, cutoff 0) or, on a depth
// twin, everything at or below the depth-write alpha cutoff — judged before
// the opacity, which fades the whole object (materials/depthPrepass.ts).
float alphaBeforeOpacity =
	speAlphaBeforeOpacity < 0.0 ? gl_FragColor.a : speAlphaBeforeOpacity;
if (gl_FragColor.a <= 0.0 || alphaBeforeOpacity <= alphaDiscardCutoff) discard;

gVelocity = vec4(velocity, 0.0, 1.0);
`)),this}buildShader(t,n){this.resultCode[t]=n.build(this.setShader(t),"v4")}setMaterial(t,n){return this.defines={},this}addFlow(t,n,e){return this.addSlot(t).addCache(n).addContext(e)}removeFlow(){return this.removeSlot().removeCache().removeContext()}addCache(t){return this.cache=t??"",this.caches.push(this.cache),this}removeCache(){return this.caches.pop(),this.cache=this.caches[this.caches.length-1]||"",this}addContext(t){return this.context=Object.assign({},this.context,t),this.context.extra=this.context.extra||{},this.contexts.push(this.context),this}removeContext(){return this.contexts.pop(),this.context=this.contexts[this.contexts.length-1]||{},this}addSlot(t){return this.slot=t||"",this.slots.push(this.slot),this}removeSlot(){return this.slots.pop(),this.slot=this.slots[this.slots.length-1]||"",this}addFragmentVariable(t,n){this.fragmentVariables[t]===void 0&&(this.addFragmentCode(`${n} ${t};`),this.fragmentVariables[t]="")}addFragmentParsVariable(t,n){this.fragmentParsVariables[t]===void 0&&(this.addFragmentParsCode(`${n} ${t};`),this.fragmentParsVariables[t]="")}addVertexParsVariable(t,n){this.vertexParsVariables[t]===void 0&&(this.addVertexParsCode(`${n} ${t};`),this.vertexParsVariables[t]="")}addVertexCode(t){this.addCode(t,"vertex")}addFragmentCode(t){this.addCode(t,"fragment")}addCode(t,n){this.code[n??this.shader]+=t+`
`}addVertexNodeCode(t){this.addNodeCode(t,"vertex")}addFragmentNodeCode(t){this.addNodeCode(t,"fragment")}addNodeCode(t,n){this.nodeCode[n??this.shader]+=t+`
`}clearNodeCode(t){t=t??this.shader;let n=this.nodeCode[t];return this.nodeCode[t]="",n}clearVertexNodeCode(){return this.clearNodeCode("vertex")}clearFragmentNodeCode(){return this.clearNodeCode("fragment")}addVertexFinalCode(t){this.addFinalCode(t,"vertex")}addFragmentFinalCode(t){this.addFinalCode(t,"fragment")}addFinalCode(t,n){this.finalCode[n??this.shader]+=t+`
`}addVertexParsCode(t){this.addParsCode(t,"vertex")}addFragmentParsCode(t){this.addParsCode(t,"fragment")}addParsCode(t,n){this.parsCode[n??this.shader]+=t+`
`}addVaryCode(t){this.addVertexParsCode(t),this.addFragmentParsCode(t)}isCache(t){return this.caches.indexOf(t)!==-1}isSlot(t){return this.slots.indexOf(t)!==-1}define(t,n){this.defines[t]=n===void 0?1:n}require(t){Array.isArray(this.requires[t])?this.requires[t][0]=!0:this.requires[t]=!0}isDefined(t){return this.defines[t]!==void 0}getVar(t,n,e,i="varying",a="V",r=""){let o=this.getVars(i),l=o[t];if(!l){let c=o.length;l={name:e||"node"+a+c+(r?"_"+r:""),type:n},o.push(l),o[t]=l}return l}getTempVar(t,n,e,i){return this.getVar(t,n,e,this.shader,"T",i)}getAttribute(t,n){if(!this.attributes[t]){let e=this.getVar(t,n);this.addVertexParsCode("attribute "+n+" "+t+";"),this.addVertexFinalCode(e.name+" = "+t+";"),this.attributes[t]={varying:e,name:t,type:n}}return this.attributes[t]}getCode(t){return[this.prefixCode,this.parsCode[t],this.getVarListCode(this.getVars("varying"),"varying"),this.getVarListCode(this.inputs.uniforms[t],"uniform"),this.getVarListCode(this.inputs.arrayUniforms[t],"uniform"),this.getIncludesCode("consts",t),this.getIncludesCode("structs",t),this.getIncludesCode("functions",t),"void main() {",this.getVarListCode(this.getVars(t)),this.code[t],this.resultCode[t],this.finalCode[t],"}"].join(`
`)}getVarListCode(t,n){n=n??"";let e="";for(let i=0,a=t.length;i<a;++i){let r=t[i],o=r.type,l=r.name,c=r.size,u=this.getFormatByType(o);if(u===void 0)throw new Error("Node pars "+u+" not found.");u.includes("[]")?e+=n+" "+u.substring(0,u.length-2)+" "+l+`[${c}];
`:e+=n+" "+u+" "+l+`;
`}return e}getVars(t){return this.inputs.vars[t??this.shader]}getNodeData(t){let n=t instanceof ue?t.uuid:t;return this.nodeData[n]=this.nodeData[n]||{}}createUniform(t,n,e,i,a,r){if(n.includes("[]")){let o=this.inputs.arrayUniforms,l=o.list.length,c=new fo({type:n,size:e.size,name:i||"nodeUA"+l+(r?"_"+r:""),node:e,needsUpdate:a});return o.list.push(c),o[t].push(c),o[t][c.name]=c,this.uniforms[c.name]=c,c}{let o=this.inputs.uniforms,l=o.list.length,c=new fo({type:n,name:i||"nodeU"+l+(r?"_"+r:""),node:e,needsUpdate:a});return o.list.push(c),o[t].push(c),o[t][c.name]=c,this.uniforms[c.name]=c,c}}createVertexUniform(t,n,e,i,a){return this.createUniform("vertex",t,n,e,i,a)}createFragmentUniform(t,n,e,i,a){return this.createUniform("fragment",t,n,e,i,a)}include(t,n,e){let i;if(t=typeof t=="string"?Fe.get(t):t,this.context.include===!1)return t.name;t instanceof Y?i=this.includes.functions:t instanceof Bt?i=this.includes.consts:t instanceof ds&&(i=this.includes.structs);let a=i[this.shader]=i[this.shader]||[];if(t){let r=a[t.name];if(r||(r=a[t.name]={node:t,deps:[]},a.push(r),r.src=t.build(this,"source")),t instanceof Y&&n&&a[n.name]&&a[n.name].deps.indexOf(t)===-1&&(a[n.name].deps.push(t),t.includes?.length)){let o=0;do this.include(t.includes[o++],n);while(o<t.includes.length)}return e&&(r.src=e),t.name}throw new Error("Include not found.")}colorToVectorProperties(t){return t.replace("r","x").replace("g","y").replace("b","z").replace("a","w")}colorToVector(t){return t.replace(/c/g,"v3")}getIncludes(t,n){return this.includes[t][n||this.shader]}getConstructorFromLength(t){return Xd[t-1]}isTypeMatrix(t){return/^m/.test(t)}getTypeLength(t){return t==="f"?1:parseInt(this.colorToVector(t).substr(1))}getTypeFromLength(t){return t===1?"f":"v"+t}findNode(...t){for(let n=0;n<arguments.length;n++){let e=t[n];if(e?.isNode)return e}}resolve(...t){for(let n=0;n<arguments.length;n++){let e=t[n];if(e!==void 0){if(e.isNode)return e;if(e.isTexture)switch(e.mapping){case Ii:case pi:return new $d(e);case Gi:return new Wd(new nn(e));default:return new nn(e)}else{if(e.isVector2)return new Ae(e);if(e.isVector3)return new ke(e);if(e.isVector4)return new hn(e)}}}}format(t,n,e){switch(this.colorToVector(e+" <- "+n)){case"f <- v2":case"f <- v3":case"f <- v4":return t+".x";case"f <- i":case"f <- b":return"float( "+t+" )";case"v2 <- f":return"vec2( "+t+" )";case"v2 <- v3":case"v2 <- v4":return t+".xy";case"v2 <- i":case"v2 <- b":case"v3 <- i":case"v3 <- b":return"vec2( float( "+t+" ) )";case"v3 <- f":return"vec3( "+t+" )";case"v3 <- v2":return"vec3( "+t+", 0.0 )";case"v3 <- v4":return t+".xyz";case"v4 <- f":return"vec4( "+t+" )";case"v4 <- v2":return"vec4( "+t+", 0.0, 1.0 )";case"v4 <- v3":return"vec4( "+t+", 1.0 )";case"v4 <- i":case"v4 <- b":return"vec4( float( "+t+" ) )";case"i <- f":case"i <- b":return"int( "+t+" )";case"i <- v2":case"i <- v3":case"i <- v4":return"int( "+t+".x )";case"b <- f":return"( "+t+" != 0.0 )";case"b <- v2":return"( "+t+" != vec2( 0.0 ) )";case"b <- v3":return"( "+t+" != vec3( 0.0 ) )";case"b <- v4":return"( "+t+" != vec4( 0.0 ) )";case"b <- i":return"( "+t+" != 0 )"}return t}getTypeByFormat(t){return jd[t]||t}getFormatByType(t){return qd[t]||t}getUUID(t,n){return(n=n===void 0||n)&&this.cache&&(t=this.cache+"-"+t),t}getElementByIndex(t){return po[t]}getIndexByElement(t){return po.indexOf(t)}isShader(t){return this.shader===t}setShader(t){return this.shader=t,this}mergeDefines(t){for(let n in t)this.defines[n]=t[n];return this.defines}mergeUniform(t){for(let n in t)this.uniforms[n]=t[n];return this.uniforms}getTextureEncodingFromMap(t){let n;return t?t.isTexture&&(n=t.colorSpace===tn?Sa:Di):n=Di,n===Di&&this.context.gamma&&(n=Sa),n}},Ua=class extends Be{},Yd=class extends Ua{constructor(t){super("v3"),this.image=t,this._value=new Mt}get value(){return this._value.x=this.image.isVideo?this.image.img.videoWidth??0:this.image.img.width,this._value.y=this.image.isVideo?this.image.img.videoHeight??0:this.image.img.height,this._value}},Fi=class extends Ua{constructor(t,n,e=1008,i=1006){super("t"),this.image=t,this.wrap=n,this.minFilter=e,this.magFilter=i}get value(){return this.image.getTexture(this.wrap,this.minFilter,this.magFilter)}},hs=class extends Be{constructor(t){super("m3"),this.nodeType="Matrix3",this.value=t??new Pt}generateReadonly(t,n,e,i,a,r){return t.format("mat3("+this.value.elements.join(", ")+")",i,n)}get elements(){return this.value.elements}set elements(t){this.value.fromArray(t)}},sn=class extends Be{constructor(t){super("m4"),this.nodeType="Matrix4",this.value=t??new En}generateReadonly(t,n,e,i,a,r){return t.format("mat4("+this.value.elements.join(", ")+")",i,n)}get elements(){return this.value.elements}set elements(t){this.value.fromArray(t)}};function ho(t,n,e,i=0){t.setUvTransform(e[0],e[1],n[0],n[1],0,0,0).premultiply(new Pt().makeRotation(i*Vi.DEG2RAD))}var Kd=class extends hs{constructor(t,n,e=0){super(new Pt),this.repeat=t,this.offset=n,this.rotation=e,ho(this.value,t,n,e)}updateMatrix(){ho(this.value,this.repeat,this.offset,this.rotation)}},An=class extends Be{constructor(t=1,n){super("v4[]"),this.nodeType="Vector4Array",this.size=t,this.value=Array.isArray(n)?n:n instanceof ae?new Array(t).fill(n):new Array(t).fill(new ae(0))}},mo=class extends Ot{constructor(t,n,e,i){super("v3"),this.nodeType="Blend",this.a=t,this.b=n,this.alpha=e,this.mode=i}generate(t,n){if(t.isShader("fragment")){let e=[];return e.push(this.a.build(t,"c")),e.push(this.b.build(t,"c")),e.push(this.alpha.build(t,"f")),e.push(this.mode.build(t,"i")),t.format("spe_blend("+e.join(",")+")",this.getType(t),n)}return console.warn("BlendNode is not compatible with "+t.shader+" shader."),t.format("vec3( 0.0 )",this.getType(t),n)}},ms=class extends Ot{constructor(t,n){super("v3"),this.nodeType="CustomColor",this.color=t,this.alpha=n,this.calpha=`g${this.uuid.toString().replace(/-/g,"")}_calpha`}generate(t,n){if(t.isShader("fragment")){let e=t.include(ms.Nodes.customColor);t.addFragmentVariable(this.calpha,"float");let i=[];return i.push(this.color.build(t,"v3")),i.push(this.mask?`luminance(${this.mask.build(t,"v3")})`:"1.0"),i.push(this.alpha.build(t,"f")),i.push(this.calpha),t.format(e+"("+i.join(",")+")",this.getType(t),n)}return console.warn("CustomColorNode is not compatible with "+t.shader+" shader."),t.format("vec3( 0.0 )",this.getType(t),n)}},zi=ms;zi.Nodes={customColor:new Y(`vec3 customColor(vec3 color, float mask, float alpha, out float calpha) {
				float lalpha = alpha * mask;
				calpha =  lalpha / clamp(lalpha + accumAlpha, 0.00001, 1.0);
				accumAlpha += (1.0 - accumAlpha) * lalpha;

				return color;
			}`)};var vs=class extends Ot{constructor(t,n){super("v3"),this.nodeType="CustomNormal",this.cnormal=t,this.alpha=n,this.calpha=`g${this.uuid.toString().replace(/-/g,"")}_calpha`}generate(t,n){if(t.isShader("fragment")){let e=t.include(vs.Nodes.customNormal);t.addFragmentVariable(this.calpha,"float");let i=[];return i.push(this.cnormal.build(t,"v3")),i.push("normal"),i.push(this.mask?`luminance(${this.mask.flow(t,"v3").result})`:"1.0"),i.push(this.alpha.build(t,"f")),i.push(this.calpha),t.format(e+"("+i.join(",")+")",this.getType(t),n)}return console.warn("CustomNormalNode is not compatible with "+t.shader+" shader."),t.format("vec3( 0.0 )",this.getType(t),n)}},gs=vs;gs.Nodes={customNormal:new Y(`vec3 customNormal(vec3 cnormal, vec3 norm, float mask, float alpha, out float calpha) {
				vec3 normal = packNormalToRGB( norm ).rgb;
				normal *= step( vec3(0.5), cnormal );

				float lalpha = alpha * mask;
				calpha =  lalpha / clamp( lalpha + accumAlpha, 0.00001, 1.0 );
				accumAlpha += ( 1.0 - accumAlpha ) * lalpha;

				return normal;
			}`)};var vo=[{a:"y",b:"z",pole:"x"},{a:"z",b:"x",pole:"y"},{a:"x",b:"y",pole:"z"}],Hn=class extends Ot{constructor(t,n,e,i,a,r,o,l,c,u,s,h,S=-1,g=0){super("v3"),this.nodeType="CustomTexture",this.texture=t,this.textureSize=n,this.crop=e,this.projection=i,this.axis=a,this.projectionAxis=S,this.uvChannel=g,this.side=r,this.size=o,this.blending=l,this.mat=c,this.isMask=h,this.alpha=u,this.mode=s,this.calpha=`g${this.uuid.toString().replace(/-/g,"")}_calpha`}uvFunction(t,n){let e=Hn.Nodes.uv.src.replace("uvTexture",`${t}_uvTexture`);return this.uvChannel>0&&(e=e.replace(/\bvUv\b/g,`vUv${this.uvChannel}`)),this.graphSample&&(e=e.replace("texture2D( tex, uvs )",this.graphSample(n,"uvs"))),new Y(e)}generate(t,n){t.require("position"),t.require("normal"),t.requires.uv[0]=!0,this.uvChannel>0&&(t.requires.uv[this.uvChannel]=!0),t.extensions.shaderTextureLOD=!0,t.extensions.derivatives=!0;let e,i=`g${this.uuid.toString().replace(/-/g,"")}`;switch(this.projection.value){case 3:{let r=this.projectionAxis;if(r===0||r===2){let{a:o,b:l,pole:c}=vo[r];e=t.include(new Y(`
vec3 ${i}_cylindricalTexture(vec3 normal, sampler2D tex, vec2 textureSize, float crop, mat3 mat, vec2 size, float blending, bool isMask, float mask, float alpha, int mode, out float calpha, out vec2 writeUv) {
                vec3 posN = normalize(position);
                float u = 0.5 + atan(posN.${o}, posN.${l}) / (2.*3.1415);
                float scaledHeight = position.${c} / (size.y * 0.5);
                float v =  (scaledHeight / 2.) + .5;

                vec2 calculatedUv = vec2(u,v);
				vec2 uvs = ( mat * vec3( calculatedUv * 2. - 1., 1. ) / 2. + 0.5 ).xy;
				writeUv = uvs;

                // Seam-safe FILTERED sample: the atan()-derived u jumps a whole
                // period at the wrap seam, so implicit derivatives would smear a
                // lowest-mip column across it. Folding the u-derivatives to the
                // nearest period keeps the true footprint — and, unlike the
                // forced-LOD sample this replaces (log2(fwidth*texSize), up to a
                // full mip too low), it leaves mip selection to the sampler, so
                // the layer's Sharpness filters and anisotropy actually apply.
                vec2 uvDx = dFdx(uvs); uvDx.x -= floor(uvDx.x + 0.5);
                vec2 uvDy = dFdy(uvs); uvDy.x -= floor(uvDy.x + 0.5);
				#ifdef GL_EXT_shader_texture_lod
                vec4 tmp = texture2DGradEXT(tex, uvs, uvDx, uvDy);
				#else
                vec4 tmp = textureGrad(tex, uvs, uvDx, uvDy);
				#endif

				vec3 col = tmp.rgb;
				float lalpha = alpha * tmp.a;
				if ( crop > 0.5 ) {
					if ( uvs.x < 0.0 || uvs.x > 1.0 || uvs.y < 0.0 || uvs.y > 1.0 )  {
						lalpha = 0.0;
					}
				}

				lalpha *= mask;

				calpha =  lalpha / clamp( lalpha + accumAlpha, 0.00001, 1.0 );
				accumAlpha += (1.0 - accumAlpha) * lalpha * (1.0 - float(isMask));

				return col;
			}
`))}else e=t.include(Hn.Nodes.cylindrical);break}case 2:{let r=this.projectionAxis;if(r===0||r===2){let{a:o,b:l,pole:c}=vo[r];e=t.include(new Y(`
vec3 ${i}_sphericalTexture(vec3 normal, sampler2D tex, vec2 textureSize, float crop, mat3 mat, vec2 size, float blending, bool isMask, float mask, float alpha, int mode, out float calpha, out vec2 writeUv) {
                vec3 posN = normalize(vPosition);
                float u = 0.5 + atan(posN.${o}, posN.${l}) / (2.*3.1415);
                float v = 0.5 + asin(posN.${c}) / 3.1415;

                vec2 calculatedUv = vec2(u,v);
				vec2 uvs = ( mat * vec3( calculatedUv * 2. - 1., 1. ) / 2. + 0.5 ).xy;
				writeUv = uvs;

                // Seam-safe FILTERED sample: the atan()-derived u jumps a whole
                // period at the wrap seam, so implicit derivatives would smear a
                // lowest-mip column across it. Folding the u-derivatives to the
                // nearest period keeps the true footprint — and, unlike the
                // forced-LOD sample this replaces (log2(fwidth*texSize), up to a
                // full mip too low), it leaves mip selection to the sampler, so
                // the layer's Sharpness filters and anisotropy actually apply.
                vec2 uvDx = dFdx(uvs); uvDx.x -= floor(uvDx.x + 0.5);
                vec2 uvDy = dFdy(uvs); uvDy.x -= floor(uvDy.x + 0.5);
				#ifdef GL_EXT_shader_texture_lod
                vec4 tmp = texture2DGradEXT(tex, uvs, uvDx, uvDy);
				#else
                vec4 tmp = textureGrad(tex, uvs, uvDx, uvDy);
				#endif

				vec3 col = tmp.rgb;
				float lalpha = alpha * tmp.a;
				if ( crop > 0.5 ) {
					if ( uvs.x < 0.0 || uvs.x > 1.0 || uvs.y < 0.0 || uvs.y > 1.0 )  {
						lalpha = 0.0;
					}
				}

				lalpha *= mask;

				calpha =  lalpha / clamp( lalpha + accumAlpha, 0.00001, 1.0 );
				accumAlpha += (1.0 - accumAlpha) * lalpha * (1.0 - float(isMask));

				return col;
			}
`))}else e=t.include(Hn.Nodes.spherical);break}case 1:{let r=["vec3(1.0, 0.0, 0.0)","vec3(0.0, 1.0, 0.0)","vec3(0.0, 0.0, 1.0)"][this.axis.value],o=["zy","xz","xy"][this.axis.value],l=new Y(`
		vec3 ${i}_planarTexture(vec3 normal, sampler2D tex, vec2 textureSize, float crop, mat3 mat, vec2 size, float blending, bool isMask, float mask, float alpha, int mode, out float calpha, out vec2 writeUv) {
				vec2 projected = (1. + (position.${o})) / 2.;
				vec2 uvs = ( mat * vec3( (projected * 2. - 1.) / (size * .5), 1. ) / 2. + 0.5 ).xy;
				writeUv = uvs;

				vec4 tmp = texture2D( tex, uvs );

				vec3 col = tmp.rgb;
				float lalpha = alpha * tmp.a;
				${this.side.value===2?"":`lalpha *= step(0.0, ${this.side.value===1?"-1.0 * ":""}dot(vObjectNormal, ${r}));`}

				if ( crop > 0.5 ) {
					if ( uvs.x < 0.0 || uvs.x > 1.0 || uvs.y < 0.0 || uvs.y > 1.0 )  {
						lalpha = 0.0;
					}
				}
				
				lalpha *= mask;

				calpha =  lalpha / clamp( lalpha + accumAlpha, 0.00001, 1.0 );
				accumAlpha += (1.0 - accumAlpha) * lalpha * (1.0 - float(isMask));

				return col;
			}`);e=t.include(l);break}case 4:e=t.include(Hn.Nodes.triplanar);break;case 0:e=t.include(this.uvFunction(i,t));break;default:e=t.include(this.uvChannel>0?this.uvFunction(i,t):Hn.Nodes.uv)}t.addFragmentVariable(this.calpha,"float");let a=[];if(a.push("normal"),a.push(this.texture.generate(t,"t")),a.push(this.textureSize.build(t,"v2")),a.push(this.crop.build(t,"f")),a.push(this.mat.build(t,"mat3")),a.push(this.size.build(t,"v2")),a.push(this.blending.build(t,"f")),a.push(this.isMask.build(t,"b")),a.push(this.mask?`luminance(${this.mask.flow(t,"v3").result})`:"1.0"),a.push(this.alpha.build(t,"f")),a.push(this.mode.build(t,"i")),a.push(this.calpha),this.projection.value===4){let r=`${i}_writeUvs`,o=r+"0",l=r+"1",c=r+"2",u=`${i}_triplanarWeights`;t.addFragmentVariable(o,"vec2"),t.addFragmentVariable(l,"vec2"),t.addFragmentVariable(c,"vec2"),t.addFragmentVariable(u,"vec3"),a.push(o),a.push(l),a.push(c),a.push(u)}else{let r=`${i}_writeUvs`;t.addFragmentVariable(r,"vec2"),a.push(r)}return t.format(e+"("+a.join(",")+")",this.getType(t),n)}},Wn=Hn;Wn.Nodes={cylindrical:new Y(`
vec3 cylindricalTexture(vec3 normal, sampler2D tex, vec2 textureSize, float crop, mat3 mat, vec2 size, float blending, bool isMask, float mask, float alpha, int mode, out float calpha, out vec2 writeUv) {
                vec3 posN = normalize(position);
                float u = 0.5 + atan(posN.z, posN.x) / (2.*3.1415);
                float scaledHeight = position.y / (size.y * 0.5);
                float v =  (scaledHeight / 2.) + .5;

                vec2 calculatedUv = vec2(u,v);
				vec2 uvs = ( mat * vec3( calculatedUv * 2. - 1., 1. ) / 2. + 0.5 ).xy;
				writeUv = uvs;

                // Seam-safe FILTERED sample: the atan()-derived u jumps a whole
                // period at the wrap seam, so implicit derivatives would smear a
                // lowest-mip column across it. Folding the u-derivatives to the
                // nearest period keeps the true footprint — and, unlike the
                // forced-LOD sample this replaces (log2(fwidth*texSize), up to a
                // full mip too low), it leaves mip selection to the sampler, so
                // the layer's Sharpness filters and anisotropy actually apply.
                vec2 uvDx = dFdx(uvs); uvDx.x -= floor(uvDx.x + 0.5);
                vec2 uvDy = dFdy(uvs); uvDy.x -= floor(uvDy.x + 0.5);
				#ifdef GL_EXT_shader_texture_lod
                vec4 tmp = texture2DGradEXT(tex, uvs, uvDx, uvDy);
				#else
                vec4 tmp = textureGrad(tex, uvs, uvDx, uvDy);
				#endif

				vec3 col = tmp.rgb;
				float lalpha = alpha * tmp.a;
				if ( crop > 0.5 ) {
					if ( uvs.x < 0.0 || uvs.x > 1.0 || uvs.y < 0.0 || uvs.y > 1.0 )  {
						lalpha = 0.0;
					}
				}

				lalpha *= mask;
				
				calpha =  lalpha / clamp( lalpha + accumAlpha, 0.00001, 1.0 );
				accumAlpha += (1.0 - accumAlpha) * lalpha * (1.0 - float(isMask));

				return col;
			}
`),spherical:new Y(`
vec3 sphericalTexture(vec3 normal, sampler2D tex, vec2 textureSize, float crop, mat3 mat, vec2 size, float blending, bool isMask, float mask, float alpha, int mode, out float calpha, out vec2 writeUv) {
                vec3 posN = normalize(vPosition);
                float u = 0.5 + atan(posN.z, posN.x) / (2.*3.1415);
                float v = 0.5 + asin(posN.y) / 3.1415;

                vec2 calculatedUv = vec2(u,v);
				vec2 uvs = ( mat * vec3( calculatedUv * 2. - 1., 1. ) / 2. + 0.5 ).xy;
				writeUv = uvs;

                // Seam-safe FILTERED sample: the atan()-derived u jumps a whole
                // period at the wrap seam, so implicit derivatives would smear a
                // lowest-mip column across it. Folding the u-derivatives to the
                // nearest period keeps the true footprint — and, unlike the
                // forced-LOD sample this replaces (log2(fwidth*texSize), up to a
                // full mip too low), it leaves mip selection to the sampler, so
                // the layer's Sharpness filters and anisotropy actually apply.
                vec2 uvDx = dFdx(uvs); uvDx.x -= floor(uvDx.x + 0.5);
                vec2 uvDy = dFdy(uvs); uvDy.x -= floor(uvDy.x + 0.5);
				#ifdef GL_EXT_shader_texture_lod
                vec4 tmp = texture2DGradEXT(tex, uvs, uvDx, uvDy);
				#else
                vec4 tmp = textureGrad(tex, uvs, uvDx, uvDy);
				#endif

				vec3 col = tmp.rgb;
				float lalpha = alpha * tmp.a;
				if ( crop > 0.5 ) {
					if ( uvs.x < 0.0 || uvs.x > 1.0 || uvs.y < 0.0 || uvs.y > 1.0 )  {
						lalpha = 0.0;
					}
				}

				lalpha *= mask;

				calpha =  lalpha / clamp( lalpha + accumAlpha, 0.00001, 1.0 );
				accumAlpha += (1.0 - accumAlpha) * lalpha * (1.0 - float(isMask));

				return col;
			}
`),uv:new Y(`vec3 uvTexture(vec3 normal, sampler2D tex, vec2 textureSize, float crop, mat3 mat, vec2 size, float blending, bool isMask, float mask, float alpha, int mode, out float calpha, out vec2 writeUv) {
				vec2 uvs = ( mat * vec3( vUv * 2. - 1., 1. ) / 2. + 0.5 ).xy;
				writeUv = uvs;

				vec4 tmp = texture2D( tex, uvs );

				vec3 col = tmp.rgb;

				float lalpha = alpha * tmp.a;
				if ( crop > 0.5 ) {
					if ( uvs.x < 0.0 || uvs.x > 1.0 || uvs.y < 0.0 || uvs.y > 1.0 )  {
						lalpha = 0.0;
					}
				}
				
				lalpha *= mask;

				calpha =  lalpha / clamp( lalpha + accumAlpha, 0.00001, 1.0 );
				accumAlpha += (1.0 - accumAlpha) * lalpha * (1.0 - float(isMask));

				return col;
			}`),triplanar:new Y(`vec3 triplanarTexture(vec3 normal, sampler2D tex, vec2 textureSize, float crop, mat3 mat, vec2 size, float blending, bool isMask, float mask, float alpha, int mode, out float calpha, out vec2 writeUvs0, out vec2 writeUvs1, out vec2 writeUvs2, out vec3 writeWeights) {
				vec3 p = position;
				vec2 uv0 = (1.0 + p.xy) / 2.0;     
				vec2 uv1 = (1.0 + p.zy) / 2.0;		
				vec2 uv2 = (1.0 + p.xz) / 2.0;		
	
				uv0 = (mat * vec3((uv0 * 2.0 - 1.0) / (size * 0.5), 1.0) / 2.0 + 0.5).xy;
				uv1 = (mat * vec3((uv1 * 2.0 - 1.0) / (size * 0.5), 1.0) / 2.0 + 0.5).xy;
				uv2 = (mat * vec3((uv2 * 2.0 - 1.0) / (size * 0.5), 1.0) / 2.0 + 0.5).xy;

				// Range from 3 to 128 seems to be good
				float exponent = (1.0 - blending) * 125.0 + 3.0;

				vec3 n = vObjectNormal;
				vec3 weights = abs(normalize(n));
				weights = pow(weights, vec3(exponent));
				weights /= dot(weights, vec3(1.0));

				// Write out all sets of UVs that we generated
				writeUvs0 = uv0;
				writeUvs1 = uv1;
				writeUvs2 = uv2;
				writeWeights = weights;

				// Plain filtered samples: triplanar UVs are continuous (no wrap
				// seam), so implicit derivatives are already correct — the
				// forced-LOD sample this replaces bypassed the layer's Sharpness
				// filters and over-blurred by up to a mip (fwidth overestimates
				// the footprint; see the spherical/cylindrical variants).
				vec4 tmp = 
					texture2D(tex, uv0) * weights.z + 
					texture2D(tex, uv1) * weights.x + 
					texture2D(tex, uv2) * weights.y;

				vec3 col = tmp.rgb;
				float lalpha = alpha * tmp.a;

				// Apply cropping across all 3 planes
				if ( crop > 0.5 ) {
					if ( uv0.x < 0.0 || uv0.x > 1.0 || uv0.y < 0.0 || uv0.y > 1.0 )  {
						lalpha = 0.0;
					}
					if ( uv1.x < 0.0 || uv1.x > 1.0 || uv1.y < 0.0 || uv1.y > 1.0 )  {
						lalpha = 0.0;
					}
					if ( uv2.x < 0.0 || uv2.x > 1.0 || uv2.y < 0.0 || uv2.y > 1.0 )  {
						lalpha = 0.0;
					}
				}

				lalpha *= mask;
				calpha =  lalpha / clamp(lalpha + accumAlpha, 0.00001, 1.0);
				accumAlpha += (1.0 - accumAlpha) * lalpha * (1.0 - float(isMask));

				return col;//n * 0.5 + 0.5;
			}			
			`)};var si=class extends Ot{constructor(t,n,e,i,a,r,o,l,c,u,s,h){super("v3"),this.nodeType="Depth",this.gradientType=t,this.smooth=n,this.near=e,this.far=i,this.isVector=a,this.isWorldSpace=r,this.origin=o,this.direction=l,this.colors=c,this.steps=u,this.isMask=h,this.alpha=s,this.calpha=`g${this.uuid.toString().replace(/-/g,"")}_calpha`}generate(t,n){let e=`g${this.uuid.toString().replace(/-/g,"")}`,i=new Y(`vec3 ${e}_sdepth(float near, float far, vec3 origin, vec3 direction, vec4 colors[${e}_MAX_COLORS], float steps[${e}_MAX_COLORS], bool isMask, float mask, float alpha, out float calpha) {
               vec4 color = colors[0];
               #ifdef ${e}_IS_VECTOR
                   #ifdef ${e}_LINEAR
                       #ifdef ${e}_WORLDSPACE
                       float depth = vectorLinearWorldSpaceDepth(direction, origin, near, far);
                       #else
                       float depth = vectorLinearObjectSpaceDepth(direction, origin, near, far);
                       #endif
                   #else
                       #ifdef ${e}_WORLDSPACE
                           float depth = vectorSphericalWorldSpaceDepth(origin, near, far);
                       #else
                           float depth = vectorSphericalObjectSpaceDepth(origin, near, far);
                       #endif
                   #endif
               #else
                   float dist = length(vWPosition - cameraPosition);
			       float depth = ( dist - near ) / ( far - near );
               #endif


              float p;
              #ifdef ${e}_SMOOTH
				for ( int i = 1; i < ${e}_MAX_COLORS; i++ ) {
						p = clamp( ( depth - steps[i-1] ) / ( steps[i] - steps[i-1] ), 0.0, 1.0 );
						color = mix(color, colors[i], smoothstep(0.0, 1.0, p));
					}
              #else
                for ( int i = 1; i < ${e}_MAX_COLORS; i++ ) {
                   p = clamp(( depth - steps[i - 1] ) / ( steps[i] - steps[i - 1] ), 0.0, 1.0);
                   color = mix(color, colors[i], p);
                 }
              #endif

               float lalpha = alpha * color.a * mask;
               calpha = mix(lalpha / clamp(lalpha + accumAlpha, 0.00001, 1.0), lalpha, float(isMask));
			   accumAlpha += (1.0 - accumAlpha) * lalpha * (1.0 - float(isMask));
			   
               return color.rgb;
			}`,[si.Nodes.vectorLinearWorldSpaceDepth,si.Nodes.vectorLinearObjectSpaceDepth,si.Nodes.vectorSphericalObjectSpaceDepth,si.Nodes.vectorSphericalWorldSpaceDepth]);if(t.isShader("fragment")){t.define(`${e}_MAX_COLORS`,this.colors.value.length),this.smooth.value&&t.define(`${e}_SMOOTH`),this.isVector.value>.5&&t.define(`${e}_IS_VECTOR`),this.gradientType.value===0&&t.define(`${e}_LINEAR`),this.isWorldSpace.value>.5&&t.define(`${e}_WORLDSPACE`),t.require("worldPosition"),t.addFragmentVariable(this.calpha,"float");let a=t.include(i),r=[];return r.push(this.near.build(t,"f")),r.push(this.far.build(t,"f")),r.push(this.origin.build(t,"v3")),r.push(this.direction.build(t,"v3")),r.push(this.colors.build(t,"v4[]")),r.push(this.steps.build(t,"f[]")),r.push(this.isMask.build(t,"b")),r.push(this.mask?`luminance(${this.mask.flow(t,"v3").result})`:"1.0"),r.push(this.alpha.build(t,"f")),r.push(this.calpha),t.format(a+"("+r.join(",")+")",this.getType(t),n)}return console.warn("DepthNode is not compatible with "+t.shader+" shader."),t.format("vec3( 0.0 )",this.getType(t),n)}},_s=si;_s.Nodes={vectorLinearWorldSpaceDepth:new Y(`float vectorLinearWorldSpaceDepth(vec3 direction, vec3 origin, float near, float far) {
               vec3 n = normalize(direction);
               float dist = (n.x*(vWPosition.x - origin.x) + n.y*(vWPosition.y - origin.y) + n.z*(vWPosition.z - origin.z));
               return ( dist - near ) / ( far - near );
            }`),vectorLinearObjectSpaceDepth:new Y(`float vectorLinearObjectSpaceDepth(vec3 direction, vec3 origin, float near, float far) {
               vec3 n = normalize(direction);
               float dist = (n.x*(position.x - origin.x) + n.y*(position.y - origin.y) + n.z*(position.z - origin.z));
               return ( dist - near ) / ( far - near );
            }`),vectorSphericalWorldSpaceDepth:new Y(`float vectorSphericalWorldSpaceDepth(vec3 origin, float near, float far) {
               float dist = length(vWPosition - origin);
               return ( dist - near ) / ( far - near );
            }`),vectorSphericalObjectSpaceDepth:new Y(`float vectorSphericalObjectSpaceDepth(vec3 origin, float near, float far) {
               float dist = length(position - origin);
               return ( dist - near ) / ( far - near );
            }`)};var xs=class extends Ot{constructor(t,n,e,i,a,r,o){super("v3"),this.nodeType="Cavity",this.firstTime=!0,this.ridge=t,this.valley=n,this.normalViewMap=e,this.resolution=i,this.isMask=o,this.alpha=a,this.mode=r,this.calpha=`g${this.uuid.toString().replace(/-/g,"")}_calpha`}generate(t,n){if(this.firstTime&&(t.addVertexParsVariable("randomColor","attribute vec3"),t.addVertexParsVariable("vID","flat out float"),t.addFragmentParsVariable("vID","flat in float"),t.addVertexFinalCode(`
                vID = randomColor.r;
            `)),t.isShader("fragment")){t.addFragmentVariable(this.calpha,"float");let e=t.include(xs.Nodes.cavity),i=[];return i.push(this.normalViewMap.getTexture(t,"t")),i.push(this.resolution.build(t,"v2")),i.push(this.ridge.build(t,"f")),i.push(this.valley.build(t,"f")),i.push(this.isMask.build(t,"b")),i.push(this.mask?`luminance(${this.mask.flow(t,"v3").result})`:"1.0"),i.push(this.alpha.build(t,"f")),i.push(this.mode.build(t,"i")),i.push(this.calpha),this.firstTime=!this.firstTime,t.format(e+"("+i.join(",")+")",this.getType(t),n)}return console.warn("CavityNode is not compatible with "+t.shader+" shader."),t.format("vec3( 0.0 )",this.getType(t),n)}},Ss=xs;Ss.Nodes=(function(){let t=new Y(`float cavitySoftClamp(float c, float control) {
				if (c < 0.5 / control) return c * (1.0 - c * control);
				return 0.25 / control;
			}`);return{cavity:new Y(`vec3 cavity(sampler2D normalViewMap, vec2 resolution, float ridge, float valley, bool isMask, float mask, float alpha, int mode, out float calpha) {
				// The factors saturate the soft clamp by 2 — beyond that the
				// response is visually identical, so 2 is the ceiling
				// everywhere (panel, DSL, variables, old files).
				ridge = clamp(ridge, 0.0, 2.0);
				valley = clamp(valley, 0.0, 2.0);

				vec2 nuv = gl_FragCoord.xy / resolution;
				vec2 texel = vec2(1.0) / resolution;

				vec4 nUp = texture2D(normalViewMap, nuv + vec2(0.0, texel.y));
				vec4 nDown = texture2D(normalViewMap, nuv - vec2(0.0, texel.y));
				vec4 nLeft = texture2D(normalViewMap, nuv - vec2(texel.x, 0.0));
				vec4 nRight = texture2D(normalViewMap, nuv + vec2(texel.x, 0.0));

				float curv = 0.0;
				if (nUp.a == vID && nDown.a == vID && nLeft.a == vID && nRight.a == vID &&
					dot(nUp.xyz, nUp.xyz) > 0.5 && dot(nDown.xyz, nDown.xyz) > 0.5 &&
					dot(nLeft.xyz, nLeft.xyz) > 0.5 && dot(nRight.xyz, nRight.xyz) > 0.5) {
					float ndiff = (nUp.y - nDown.y) + (nRight.x - nLeft.x);
					// Blender's control mapping (workbench_data.c): a bigger
					// factor lowers the control, which raises both the linear
					// range and the clamp ceiling of the soft clamp — the
					// factors get a real O(1) signal to scale.
					float ridgeControl = 0.5 / max(ridge * ridge, 0.0001);
					float valleyControl = 0.7 / max(valley * valley, 0.0001);
					curv = ndiff > 0.0
						? 2.0 * cavitySoftClamp(ndiff, ridgeControl)
						: -2.0 * cavitySoftClamp(-ndiff, valleyControl);
					// Dead-zone: sub-visible curvature (buffer quantization
					// noise, near-zero factors) is no curvature.
					if (abs(curv) < 0.001) curv = 0.0;
				}

				// Where there is no curvature the layer says NOTHING: composite
				// with weight 0 (the outline layer's pattern) so flat pixels are
				// a bit-exact passthrough. Compositing the identity mid-grey at
				// full alpha instead perturbs the frame by float ulps
				// (1-2(1-b)(1-o) != b exactly), which downstream edge-AA
				// amplified into visible silhouette speckles. Mask mode keeps
				// the full-coverage grey — the mask IS the color output.
				// ("active" is a GLSL ES reserved word — hence cavityOn.)
				float cavityOn = curv != 0.0 ? 1.0 : 0.0;
				float lalpha = alpha * mask * mix(cavityOn, 1.0, float(isMask));
				calpha = mix(lalpha / clamp(lalpha + accumAlpha, 0.00001, 1.0), lalpha, float(isMask));
				accumAlpha += (1.0 - accumAlpha) * lalpha * (1.0 - float(isMask));

				return vec3(clamp(0.5 + 0.5 * curv, 0.0, 1.0));
			}`,[t])}})();var Ue=(function(){let t=new Y(`vec3 random3(vec3 c) {
			float j = 4096.0*sin(dot(c,vec3(17.0, 59.4, 15.0)));
			vec3 r;
			r.z = fract(512.0*j);
			j *= .125;
			r.x = fract(512.0*j);
			j *= .125;
			r.y = fract(512.0*j);
			return r-0.5;
		}`),n=new Y(`float simplexFast(vec3 p) {
			 vec3 s = floor(p + dot(p, vec3(F3)));
			 mediump vec3 x = p - s + dot(s, vec3(G3));
			 mediump vec3 hs = s;
			 
			 mediump vec3 e = step(vec3(0.0), x - x.yzx);
			 mediump vec3 i1 = e*(1.0 - e.zxy);
			 mediump vec3 i2 = 1.0 - e.zxy*(1.0 - e);
				
			 mediump vec3 x1 = x - i1 + G3;
			 mediump vec3 x2 = x - i2 + 2.0*G3;
			 mediump vec3 x3 = x - 1.0 + 3.0*G3;
			 
			 mediump vec4 w, d;
			 
			 w.x = dot(x, x);
			 w.y = dot(x1, x1);
			 w.z = dot(x2, x2);
			 w.w = dot(x3, x3);
			 
			 w = max(0.6 - w, 0.0);
			 
			 d.x = dot(random3(hs), x);
			 d.y = dot(random3(hs + i1), x1);
			 d.z = dot(random3(hs + i2), x2);
			 d.w = dot(random3(hs + 1.0), x3);
			 
			 w *= w;
			 w *= w;
			 d *= w;
			 
			 return dot(d, vec4(52.0));
		}`,[t]);n.keywords.F3=new Bt("float F3 0.3333333"),n.keywords.G3=new Bt("float G3 0.1666667");let e=new Y(`float simplexPrecise(vec3 p) {
			 vec3 s = floor(p + dot(p, vec3(F3)));
			 vec3 x = p - s + dot(s, vec3(G3));
			 
			 vec3 e = step(vec3(0.0), x - x.yzx);
			 vec3 i1 = e*(1.0 - e.zxy);
			 vec3 i2 = 1.0 - e.zxy*(1.0 - e);
				
			 vec3 x1 = x - i1 + G3;
			 vec3 x2 = x - i2 + 2.0*G3;
			 vec3 x3 = x - 1.0 + 3.0*G3;
			 
			 vec4 w, d;
			 
			 w.x = dot(x, x);
			 w.y = dot(x1, x1);
			 w.z = dot(x2, x2);
			 w.w = dot(x3, x3);
			 
			 w = max(0.6 - w, 0.0);
			 
			 d.x = dot(random3(s), x);
			 d.y = dot(random3(s + i1), x1);
			 d.z = dot(random3(s + i2), x2);
			 d.w = dot(random3(s + 1.0), x3);
			 
			 w *= w;
			 w *= w;
			 d *= w;
			 
			 return dot(d, vec4(52.0));
		}`,[t]);e.keywords.F3=new Bt("float F3 0.3333333"),e.keywords.G3=new Bt("float G3 0.1666667");let i=new Y(`float simplexFractal(vec3 m) {
			mat3 rot1 = mat3(-0.37, 0.36, 0.85,-0.14,-0.93, 0.34,0.92, 0.01,0.4);
			mat3 rot2 = mat3(-0.55,-0.39, 0.74, 0.33,-0.91,-0.24,0.77, 0.12,0.63);
			mat3 rot3 = mat3(-0.71, 0.52,-0.47,-0.08,-0.72,-0.68,-0.7,-0.45,0.56);
			return 0.5333333 * simplexFast(m * rot1)
				 + 0.2666667 * simplexFast(2.0 * m * rot2)
				 + 0.1333333 * simplexFast(4.0 * m * rot3)
				 + 0.0666667 * simplexFast(8.0 * m);
		}`,[n]),a=new Y("vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}"),r=new Y("vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}"),o=new Y(`float simplexAshima(vec3 v) {
		  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
		  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
		  vec3 i  = floor(v + dot(v, C.yyy) );
		  vec3 x0 =   v - i + dot(i, C.xxx) ;
		  vec3 g = step(x0.yzx, x0.xyz);
		  vec3 l = 1.0 - g;
		  vec3 i1 = min( g.xyz, l.zxy );
		  vec3 i2 = max( g.xyz, l.zxy );
		  vec3 x1 = x0 - i1 + 1.0 * C.xxx;
		  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
		  vec3 x3 = x0 - 1. + 3.0 * C.xxx;
		  i = mod(i, 289.0 ); 
		  vec4 p = permute( permute( permute( 
					 i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
				   + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
				   + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
		  float n_ = 1.0/7.0; 
		  vec3  ns = n_ * D.wyz - D.xzx;
		  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);  
		  vec4 x_ = floor(j * ns.z);
		  vec4 y_ = floor(j - 7.0 * x_ );    
		  vec4 x = x_ *ns.x + ns.yyyy;
		  vec4 y = y_ *ns.x + ns.yyyy;
		  vec4 h = 1.0 - abs(x) - abs(y);
		  vec4 b0 = vec4( x.xy, y.xy );
		  vec4 b1 = vec4( x.zw, y.zw );
		  vec4 s0 = floor(b0)*2.0 + 1.0;
		  vec4 s1 = floor(b1)*2.0 + 1.0;
		  vec4 sh = -step(h, vec4(0.0));
		  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
		  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
		  vec3 p0 = vec3(a0.xy,h.x);
		  vec3 p1 = vec3(a0.zw,h.y);
		  vec3 p2 = vec3(a1.xy,h.z);
		  vec3 p3 = vec3(a1.zw,h.w);
		  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
		  p0 *= norm.x;
		  p1 *= norm.y;
		  p2 *= norm.z;
		  p3 *= norm.w;
		  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
		  m = m * m;
		  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
										dot(p2,x2), dot(p3,x3) ) );
		}`,[a,r]),l=new Y("vec4 mod289(vec4 x){return x - floor(x * (1.0 / 289.0)) * 289.0;}"),c=new Y("vec4 perm(vec4 x){return mod289(((x * 34.0) + 1.0) * x);}",[l]),u=new Y(`float noise(vec3 p){
			vec3 a = floor(p);
			vec3 d = p - a;
			d = d * d * (3.0 - 2.0 * d);
			vec4 b = a.xxyy + vec4(0.0, 1.0, 0.0, 1.0);
			vec4 k1 = perm(b.xyxy);
			vec4 k2 = perm(k1.xyxy + b.zzww);
			vec4 c = k2 + a.zzzz;
			vec4 k3 = perm(c);
			vec4 k4 = perm(c + 1.0);
			vec4 o1 = fract(k3 * (1.0 / 41.0));
			vec4 o2 = fract(k4 * (1.0 / 41.0));
			vec4 o3 = o2 * d.z + o1 * (1.0 - d.z);
			vec2 o4 = o3.yw * d.x + o3.xz * (1.0 - d.x);
			return o4.y * d.y + o4.x * (1.0 - d.y);
		}`,[c]),s=new Y(`float fbm(vec3 x) {
			float v = 0.0;
			float a = 0.5;
			vec3 shift = vec3(100);
			for (int i = 0; i < NUM_OCTAVES; ++i) {
				v += a * noise(x);
				x = x * 2.0 + shift;
				a *= 0.5;
			}
			return v;
		}`,[u]);s.keywords.NUM_OCTAVES=new Bt("int NUM_OCTAVES 5");let h=new Y("vec3 fade(vec3 t) {return t*t*t*(t*(t*6.0-15.0)+10.0);}"),S=new Y(`float perlin(vec3 P){
		  vec3 Pi0 = floor(P);
		  vec3 Pi1 = Pi0 + vec3(1.0);
		  Pi0 = mod(Pi0, 289.0);
		  Pi1 = mod(Pi1, 289.0);
		  vec3 Pf0 = fract(P);
		  vec3 Pf1 = Pf0 - vec3(1.0);
		  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
		  vec4 iy = vec4(Pi0.yy, Pi1.yy);
		  vec4 iz0 = Pi0.zzzz;
		  vec4 iz1 = Pi1.zzzz;
		  vec4 ixy = permute(permute(ix) + iy);
		  vec4 ixy0 = permute(ixy + iz0);
		  vec4 ixy1 = permute(ixy + iz1);
		  vec4 gx0 = ixy0 / 7.0;
		  vec4 gy0 = fract(floor(gx0) / 7.0) - 0.5;
		  gx0 = fract(gx0);
		  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
		  vec4 sz0 = step(gz0, vec4(0.0));
		  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
		  gy0 -= sz0 * (step(0.0, gy0) - 0.5);
		  vec4 gx1 = ixy1 / 7.0;
		  vec4 gy1 = fract(floor(gx1) / 7.0) - 0.5;
		  gx1 = fract(gx1);
		  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
		  vec4 sz1 = step(gz1, vec4(0.0));
		  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
		  gy1 -= sz1 * (step(0.0, gy1) - 0.5);
		  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
		  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
		  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
		  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
		  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
		  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
		  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
		  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);
		  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
		  g000 *= norm0.x;
		  g010 *= norm0.y;
		  g100 *= norm0.z;
		  g110 *= norm0.w;
		  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
		  g001 *= norm1.x;
		  g011 *= norm1.y;
		  g101 *= norm1.z;
		  g111 *= norm1.w;
		  float n000 = dot(g000, Pf0);
		  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
		  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
		  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
		  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
		  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
		  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
		  float n111 = dot(g111, Pf1);
		  vec3 fade_xyz = fade(Pf0);
		  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
		  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
		  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 
		  return 2.2 * n_xyz;
		}`,[a,r,h]),g=new Y(`float hashwithoutsine13(vec3 p3)
		{
			p3  = fract(p3 * .1031);
			p3 += dot(p3, p3.yzx + 33.33);
			return fract((p3.x + p3.y) * p3.z);
		}`),T=new Y(`vec3 hashwithoutsine33(vec3 p3)
		{
			p3 = fract(p3 * vec3(.1031, .1030, .0973));
			p3 += dot(p3, p3.yxz+33.33);
			return fract((p3.xxy + p3.yxx)*p3.zyx);
		}`),d=new Y(`float metric(in vec3 p)
		{
			
			return length(p);

			
			
			
		}`),w=new Y(`float smin( float a, float b, float k )
		{
			float h = smoothstep(0.0, 1.0, 0.5 + 0.5 * (b - a) / k);
			float correction = k * h * (1.0 - h);
			return mix(b, a, h) - correction;
		}`),f=new Y(`float smax( float a, float b, float k )
		{
			float h = smoothstep(1.0, 0.0, 0.5 + 0.5 * (a - b) / k);
			float correction = k * h * (1.0 - h);
			return mix(a, b, h) + correction;
		}`),_=new Y(`float remap(float value, float input_min, float input_max, float output_min, float output_max) {
			// Compute width of each interval
			float input_width = input_max - input_min;
			float output_width = output_max - output_min;
		
			// Convert input range into a 0-1 range 
			float scaled = (value - input_min) / input_width;
		
			// Convert the 0-1 range into a value in output range
			return output_min + (scaled * output_width);
		}`);return{simplexFast:n,simplexPrecise:e,simplexFractal:i,simplexAshima:o,fbm:s,perlin:S,voronoi:new Y(`float voronoi(in vec3 x, in int style, in float smoothness, in float seed, in int quality) 
		{
			
			ivec3 p = ivec3(floor(x));
			vec3 f = fract(x);

			
			
			
			
			
			
			
			
			float f1_smooth = 8.0;
			float f1 = 8.0;
			float f2_smooth = 8.0;
			float f2 = 8.0;
			float e_smooth = 8.0;
			float e = 8.0;

			
			ivec3 mb;
			vec3 mr; 

			int steps = quality;
			
			for (int x = -steps; x <= steps; x++) 
			for (int y = -steps; y <= steps; y++)
			for (int z = -steps; z <= steps; z++)
			{
				ivec3 b = ivec3(x, y, z);
				vec3 r = vec3(b) + hashwithoutsine33(vec3(p + b) + seed) - f;
				float d = length(r);
				
				f1_smooth = smin(d, f1_smooth, smoothness);

				
				if (d < f1) 
				{
					f2 = f1;
					f1 = d;

					mb = ivec3(x, y, z);
					mr = r;
				} 
				else if (d < f2) 
				{
					f2 = d;
				}
			}	
			
			
			
			if (style != 0 &&  style != 5 && style != 7)
			for (int x = -steps; x <= steps; x++) 
			for (int y = -steps; y <= steps; y++)
			for (int z = -steps; z <= steps; z++)
			{
				
				ivec3 b = mb + ivec3(x, y, z);
				vec3 r = vec3(b) + hashwithoutsine33(vec3(p + b) + seed) - f;
				float d1 = dot(0.5 * (mr + r), (r - mr)); 				
				float d2 = dot(0.5 * (mr + r), normalize(r - mr));

				e_smooth = smin(d1, e_smooth, smoothness);

				e = min(e, d2);

				
				{
					ivec3 b = ivec3(x, y, z);
					if (b != mb) 
					{
						vec3 r = vec3(b) + hashwithoutsine33(vec3(p + b) + seed) - f;
						float d = length(r);

						f2_smooth = smin(d, f2_smooth, smoothness);
					}
				}
			}

			
			if (style == 0) 
			{
				return f1_smooth;
			}
			if (style == 1) 
			{
				return f2_smooth;
			}
			if (style == 2) 
			{
				return f2_smooth - f1_smooth;
				
				
				
			}
			if (style == 3) 
			{
				
				float a = f1; 
				float b = f2;
				float k = 3.0;
				float h = max(k - abs(a - b), 0.0) / k;
				float final = min(a, b) - h * h * k * (1.0 / 4.0);
				return final;
			}
			if (style == 4) 
			{
				
				return exp(5.0 * e_smooth);
			}
			if (style == 5) 
			{
				return pow(f1_smooth, 3.0);
			}
			if (style == 6) 
			{				
				const float eps = 0.0125;

				
				float thickness = smoothness * 0.25 + eps;

				
				float blur = pow(smoothness, 3.0) * 0.25 + eps;

				return smoothstep(
					thickness - thickness * blur, 
					thickness + thickness * blur, 
					e
				);
			}
			if (style == 7) 
			{
				return hashwithoutsine13(vec3(p + mb) + seed);
			}
		}
	`,[g,T,d,w,f,_])}})(),Ts=class extends Ot{constructor(t,n,e,i,a,r,o){super("v3"),this.nodeType="Dust",this.color=t,this.coverage=n,this.softness=e,this.noiseStrength=i,this.noiseScale=a,this.isMask=o,this.alpha=r,this.calpha=`g${this.uuid.toString().replace(/-/g,"")}_calpha`}generate(t,n){if(t.require("worldNormal"),t.isShader("fragment")){t.addFragmentVariable(this.calpha,"float");let e=t.include(Ts.Nodes.dust),i=[];return i.push(this.color.build(t,"c")),i.push(this.coverage.build(t,"f")),i.push(this.softness.build(t,"f")),i.push(this.noiseStrength.build(t,"f")),i.push(this.noiseScale.build(t,"f")),i.push(this.isMask.build(t,"b")),i.push(this.mask?`luminance(${this.mask.flow(t,"v3").result})`:"1.0"),i.push(this.alpha.build(t,"f")),i.push(this.calpha),t.format(e+"("+i.join(",")+")",this.getType(t),n)}return console.warn("DustNode is not compatible with "+t.shader+" shader."),t.format("vec3( 0.0 )",this.getType(t),n)}},bs=Ts;bs.Nodes={dust:new Y(`vec3 dust(vec3 color, float coverage, float softness, float noiseStrength, float noiseScale, bool isMask, float mask, float alpha, out float calpha) {
				float facingUp = dot(normalize(vWNormal), vec3(0.0, 1.0, 0.0));

				float breakup = 0.0;
				if (noiseStrength != 0.0) {
					vec3 st = position / noiseScale;
					float noise = simplexFast(st + vec3(1.7, 9.2, 1.0));
					breakup = noise * noiseStrength;
				}

				float soft = max(softness, 0.0001);
				float settle = mix(1.0 + soft, -1.0 - soft, clamp(coverage, 0.0, 1.0));
				float amount = smoothstep(settle - soft, settle + soft, facingUp + breakup);

				float lalpha = amount * alpha * mask;
				calpha = mix(lalpha / clamp(lalpha + accumAlpha, 0.00001, 1.0), lalpha, float(isMask));
				accumAlpha += (1.0 - accumAlpha) * lalpha * (1.0 - float(isMask));

				return color;
			 }`,[Ue.simplexFast])};var Zd=class extends Ot{constructor(t,n,e,i,a,r,o,l){super("v3"),this.nodeType="Fresnel",this.color=t,this.bias=n,this.scale=e,this.intensity=i,this.factor=a,this.isMask=l,this.alpha=r,this.mode=o,this.calpha=`g${this.uuid.toString().replace(/-/g,"")}_calpha`}generate(t,n){if(t.require("vWorldViewDir"),t.require("worldNormal"),t.isShader("fragment")){t.addFragmentVariable(this.calpha,"float");let e=new Y(`vec3 fresnel(vec3 color, float bias, float scale, float intensity, float factor, bool isMask, float mask, float alpha, int mode, out float calpha) {
					float fresnel = bias + scale * pow( abs( factor + dot( normalize( vWorldViewDir ), normalize( vWNormal ) ) ), intensity );

					float lalpha = clamp(fresnel, 0.0, 1.0) * alpha * mask;
					calpha = mix(lalpha / clamp(lalpha + accumAlpha, 0.00001, 1.0), lalpha, float(isMask));
					accumAlpha += (1.0 - accumAlpha) * lalpha * (1.0 - float(isMask));

					return color;
				}`),i=t.include(e),a=[];return a.push(this.color.build(t,"c")),a.push(this.bias.build(t,"f")),a.push(this.scale.build(t,"f")),a.push(this.intensity.build(t,"f")),a.push(this.factor.build(t,"f")),a.push(this.isMask.build(t,"b")),a.push(this.mask?`luminance(${this.mask.flow(t,"v3").result})`:"1.0"),a.push(this.alpha.build(t,"f")),a.push(this.mode.build(t,"i")),a.push(this.calpha),t.format(i+"("+a.join(",")+")",this.getType(t),n)}return console.warn("FresnelNode is not compatible with "+t.shader+" shader."),t.format("vec3( 0.0 )",this.getType(t),n)}},ws=class extends Ot{constructor(t,n,e,i,a,r,o,l,c){super("v3"),this.nodeType="Gradient",this.gradientType=t,this.smooth=n,this.colors=e,this.steps=i,this.offset=a,this.morph=r,this.angle=o,this.isMask=c,this.alpha=l,this.calpha=`g${this.uuid.toString().replace(/-/g,"")}_calpha`}generate(t,n){if(t.isShader("fragment")){t.define("GRAD_MAX",10),t.requires.uv[0]=!0,t.addFragmentVariable(this.calpha,"float");let e=t.include(ws.Nodes.gradient),i=[];return i.push(this.gradientType.build(t,"i")),i.push(this.smooth.build(t,"b")),i.push(this.colors.build(t,"v4[]")),i.push(this.steps.build(t,"f[]")),i.push(this.offset.build(t,"v2")),i.push(this.morph.build(t,"v2")),i.push(this.angle.build(t,"f")),i.push(this.isMask.build(t,"b")),i.push(this.mask?`luminance(${this.mask.flow(t,"v3").result})`:"1.0"),i.push(this.alpha.build(t,"f")),i.push(this.calpha),t.format(e+"("+i.join(",")+")",this.getType(t),n)}return console.warn("GradientNode is not compatible with "+t.shader+" shader."),t.format("vec3( 0.0 )",this.getType(t),n)}},Es=ws;Es.Nodes={gradient:new Y(`vec3 gradient(int gradientType, bool smoothed, vec4 colors[GRAD_MAX], float steps[GRAD_MAX], vec2 offset, vec2 morph, float angle, bool isMask, float mask, float alpha, out float calpha) {
				vec4 color = colors[0];
				float t;
				if ( gradientType == 1 ) {
					t = distance (
						( vUv + morph ) * 3.0,
						( vUv + offset ) + 1.0
					) + angle;
				} else if ( gradientType == 2 ) {
					float polar = atan(
						vUv.x + morph.x - 0.5 + offset.x,
						vUv.y + morph.y - 0.5 + offset.y
					) * -1.0;
					t = fract( ( angle / PI / -2.0 ) + 0.5 * ( polar / PI ) );
				} else {
					vec2 m = morph / vUv.xy;
					vec2 rot = vec2( 0.5 + m.x, m.y );
					vec2 dt = vec2(
						cos( angle ) * rot.x - sin( angle ) * rot.y,
						sin( angle ) * rot.x + cos( angle ) * rot.y
					);
					vec2 pt = ( vUv - 0.5 + offset ) / 2.0 + dt / 2.0;
					t = dot( pt, dt ) / dot( dt, dt );
				}

				float p;
				if (smoothed) {
					for ( int i = 1; i < GRAD_MAX; i++ ) {
						p = clamp( ( t - steps[i-1] ) / ( steps[i] - steps[i-1] ), 0.0, 1.0 );
						color = mix(color, colors[i], smoothstep(0.0, 1.0, p));
					}

				} else {
					for ( int i = 1; i < GRAD_MAX; i++ ) {
						p = clamp( ( t - steps[i-1] ) / ( steps[i] - steps[i-1] ), 0.0, 1.0 );
						color = mix(color, colors[i], p);
					}
				}

				float lalpha = alpha * color.a * mask;
				calpha = mix(lalpha / clamp(lalpha + accumAlpha, 0.00001, 1.0), lalpha, float(isMask));
				accumAlpha += (1.0 - accumAlpha) * lalpha * (1.0 - float(isMask));
				
				return color.xyz;
			}`)};var Ms=class extends Ot{constructor(t,n,e,i,a){super("v3"),this.nodeType="Matcap",this.texture=t,this.isMask=i,this.alpha=n,this.mode=e,this.calpha=`g${this.uuid.toString().replace(/-/g,"")}_calpha`,this.rotation=a}generate(t,n){if(t.isShader("fragment")){t.addFragmentVariable(this.calpha,"float");let e=t.include(Ms.Nodes.matcap);t.require("normal"),t.requires.normal=!0;let i=[];return i.push(this.texture.generate(t,"t")),i.push("normal"),i.push(this.isMask.build(t,"b")),i.push(this.mask?`luminance(${this.mask.flow(t,"v3").result})`:"1.0"),i.push(this.alpha.build(t,"f")),i.push(this.mode.build(t,"i")),i.push(this.calpha),i.push(this.rotation.build(t,"f")),t.format(e+"("+i.join(",")+")",this.getType(t),n)}return console.warn("MatcapNode is not compatible with "+t.shader+" shader."),t.format("vec3( 0.0 )",this.getType(t),n)}},ys=Ms;ys.Nodes={matcap:new Y(`vec3 matcap(sampler2D matcapTex, vec3 normal, bool isMask, float mask, float alpha, int mode, out float calpha, float rotation) {
					vec3 viewDir = normalize( vViewPosition );
					vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
					vec3 y = cross( viewDir, x );
					vec2 uv = vec2( dot( x, normal ), dot( y, normal ) );
					uv = mat2( cos(rotation), sin(rotation), -sin(rotation), cos(rotation) ) * uv;
					uv = uv * 0.495 + 0.5;
					vec4 matcapColor = texture2D( matcapTex, uv );

					float lalpha = alpha * mask;
					calpha = mix(lalpha / clamp(lalpha + accumAlpha, 0.00001, 1.0), lalpha, float(isMask));
					accumAlpha += (1.0 - accumAlpha) * lalpha * (1.0 - float(isMask));
					
					return matcapColor.rgb;
            	}`)};var Cs=class extends Ot{constructor(t,n,e,i,a,r,o,l,c,u,s,h,S,g,T,d,w,f,_){super("v3"),this.nodeType="Noise",this.scale=t,this.size=n,this.move=e,this.fA=i,this.fB=a,this.distortion=r,this.colorA=o,this.colorB=l,this.colorC=c,this.colorD=u,this.noiseType=h,this.voronoiStyle=g,this.highCut=T,this.lowCut=d,this.smoothness=w,this.seed=f,this.quality=_,this.isMask=S,this.alpha=s,this.calpha=`g${this.uuid.toString().replace(/-/g,"")}_calpha`}generate(t,n,e,i,a){t.requires.uv[0]=!0,t.addFragmentVariable(this.calpha,"float");let r=["simplexFast","simplexFractal","simplexAshima","fbm","perlin","voronoi"][this.noiseType.value],o=new Y(`vec3 ${r}customNoise(float scale, vec3 size, float move, vec2 fA, vec2 fB, vec2 distortion, vec4 colorA, vec4 colorB, vec4 colorC, vec4 colorD, int voronoiStyle, float highCut, float lowCut, float smoothness, float seed, int quality, bool isMask, float mask, float alpha, out float calpha) 
			{
                
				scale = max(abs(scale), 0.001);

				vec3 st = position / size;
				st /= scale;

				${r=="voronoi"?`
		float v = ${r}(st + move, voronoiStyle, smoothness, seed, quality);

		
		v = remap(v, lowCut, highCut, 0.0, 1.0);
		v = smax(v, 0.0, smoothness * 0.25);
		v = smin(v, 1.0, smoothness * 0.25);

		
		vec4 color = mix(colorA, colorC, v); 
		`:`
		float shifted = ${r}(st + vec3(1.0));
		vec3 q = vec3(${r}(st), shifted, shifted);
		vec3 warped = st + vec3(distortion, 1.0) * q;
		float rx = ${r}(warped + vec3(fA, 1.0) + move);
		vec4 color = colorA;
		if (colorA != colorB) {
			vec3 r = vec3(rx, ${r}(warped + vec3(fB, 1.0) + move), ${r}(st * q));
			float f = ${r}(st + r);
			color = mix(colorA, colorB, clamp((f * f) * 4.0, 0.0, 1.0));
		}
		color = mix(color, colorC, clamp(length(q), 0.0, 1.0));
		color = mix(color, colorD, clamp(abs(rx), 0.0, 1.0));
		`}

				float lalpha = alpha * color.a * mask;
				calpha = mix(lalpha / clamp(lalpha + accumAlpha, 0.00001, 1.0), lalpha, float(isMask));
				accumAlpha += (1.0 - accumAlpha) * lalpha * (1.0 - float(isMask));

				return clamp(color, 0.0, 1.0).rgb;
			}`,[Ue.simplexFast,Ue.simplexFractal,Ue.simplexAshima,Ue.fbm,Ue.perlin,Ue.voronoi]),l=t.include(o),c=[];return c.push(this.scale.build(t,"f")),c.push(this.size.build(t,"v3")),c.push(this.move.build(t,"f")),c.push(this.fA.build(t,"v2")),c.push(this.fB.build(t,"v2")),c.push(this.distortion.build(t,"v2")),c.push(this.colorA.build(t,"v4")),c.push(this.colorB.build(t,"v4")),c.push(this.colorC.build(t,"v4")),c.push(this.colorD.build(t,"v4")),c.push(this.voronoiStyle.build(t,"i")),c.push(this.highCut.build(t,"f")),c.push(this.lowCut.build(t,"f")),c.push(this.smoothness.build(t,"f")),c.push(this.seed.build(t,"f")),c.push(this.quality.build(t,"i")),c.push(this.isMask.build(t,"b")),c.push(this.mask?`luminance(${this.mask.flow(t,"v3").result})`:"1.0"),c.push(this.alpha.build(t,"f")),c.push(this.calpha),t.format(l+"("+c.join(",")+")",this.getType(t),n)}};Cs.numOctaves=5;var Rs=class extends Ot{constructor(t,n,e,i,a,r,o,l,c,u,s,h,S,g,T,d){super("v3"),this.nodeType="Outline",this.firstTime=!0,this.outlineColor=t,this.contourColor=n,this.outlineWidth=e,this.contourWidth=i,this.contourThreshold=a,this.outlineThreshold=r,this.contourFrequency=o,this.outlineSmoothing=l,this.contourDirection=c,this.positionalLines=u,this.compensation=s,this.resolution=h,this.normalMap=S,this.depthMap=g,this.pixelRatio=T,this.alpha=d,this.calpha=`g${this.uuid.toString().replace(/-/g,"")}_calpha`}generate(t,n){let e=`g${this.uuid.toString().replace(/-/g,"")}`;if(t.require("vWorldViewDir"),t.require("worldNormal"),t.extensions.derivatives=!0,this.compensation.value&&t.define("OUTLINE_COMPENSATION",`${e}_offset`),this.firstTime){let i=this.outlineWidth.build(t,"f"),a=this.resolution.build(t,"v2"),r=this.compensation.build(t,"b"),o=this.pixelRatio.build(t,"f");t.addVertexParsVariable("randomColor","attribute vec3"),t.addVertexParsVariable("extrudeNormal","attribute vec3"),t.addVertexParsVariable(i,"uniform float"),t.addVertexParsVariable(a,"uniform vec2"),t.addVertexParsVariable(r,"uniform bool"),t.addVertexParsVariable(o,"uniform float"),t.addVertexParsVariable("vID","flat out float"),t.addFragmentParsVariable("vID","flat in float"),t.addVertexFinalCode(`
                vID = randomColor.r;
                vec2 ${e}_offset = vec2(0.0);
                if (${r}) {
                    // Instanced draws (cloner instancing): 'transformed' is still
                    // instance-local here — three's chunks only apply instanceMatrix
                    // inside project_vertex — so apply it by hand like they do.
                    vec4 ${e}_localPosition = vec4(transformed, 1.0);
                    vec3 ${e}_extrudeNormal = extrudeNormal;
                    #ifdef USE_INSTANCING
                    ${e}_localPosition = instanceMatrix * ${e}_localPosition;
                    ${e}_extrudeNormal = mat3(instanceMatrix) * ${e}_extrudeNormal;
                    #endif
                    vec4 ${e}_clipPosition = projectionMatrix * (modelViewMatrix * ${e}_localPosition);
                    
                    
                    
                    vec3 ${e}_clipNormal = mat3(projectionMatrix) * (mat3(modelViewMatrix) * ${e}_extrudeNormal) + 0.0000001;
                    ${e}_offset = normalize(${e}_clipNormal.xy) / ${a} * (${i} / 2.0) * ${e}_clipPosition.w * 2.0 * ${o};
                    ${e}_clipPosition.xy += ${e}_offset;
                    
                    
                    gl_Position = ${e}_clipPosition;
                }
            `)}if(t.isShader("fragment")){t.requires.uv[0]=!0,t.addFragmentVariable(this.calpha,"float");let i=t.include(Rs.Nodes.outline),a=[];return a.push(this.outlineColor.build(t,"c")),a.push(this.contourColor.build(t,"c")),a.push(this.outlineWidth.build(t,"f")),a.push(this.contourWidth.build(t,"f")),a.push(this.contourThreshold.build(t,"f")),a.push(this.outlineThreshold.build(t,"f")),a.push(this.contourFrequency.build(t,"f")),a.push(this.outlineSmoothing.build(t,"f")),a.push(this.contourDirection.build(t,"v3")),a.push(this.positionalLines.build(t,"b")),a.push(this.resolution.build(t,"v2")),a.push(this.normalMap.getTexture(t,"t")),a.push(this.depthMap.getTexture(t,"t")),a.push(this.pixelRatio.build(t,"f")),a.push(this.compensation.build(t,"b")),a.push(this.mask?`luminance(${this.mask.flow(t,"v3").result})`:"1.0"),a.push(this.alpha.build(t,"f")),a.push(this.calpha),this.firstTime=!this.firstTime,t.format(i+"("+a.join(",")+")",this.getType(t),n)}return console.warn("OutlineNode is not compatible with "+t.shader+" shader."),""}},As=Rs;As.Nodes=(function(){let t=new Y(`
float sobelSample(sampler2D t, sampler2D d, vec2 uv, vec2 resolution, float outlineWidth, float pixelRatio)
{
    vec2 halton = haltonSequence[frameIndex];
    float temporalOffset = getNoiseInterleavedGradient(gl_FragCoord.xy + halton);
    float temporalAngle  = temporalOffset * PI2;

    vec2 texelSize = (vec2(1.0) / resolution);
    vec2 offsetSize = texelSize * outlineWidth * pixelRatio;

    vec2 uvSamples[9];
    vec4 normalSamples[9];

	uvSamples[0] = uv + vec2( -offsetSize.x, -offsetSize.y) + (vogelDiskSample(0, 9, temporalAngle) * texelSize);
	uvSamples[1] = uv + vec2(0.0, -offsetSize.y) + (vogelDiskSample(1, 9, temporalAngle) * texelSize);
	uvSamples[2] = uv + vec2(  offsetSize.x, -offsetSize.y) + (vogelDiskSample(2, 9, temporalAngle) * texelSize);
	uvSamples[3] = uv + vec2( -offsetSize.x, 0.0) + (vogelDiskSample(3, 9, temporalAngle) * texelSize);
	uvSamples[4] = uv;
	uvSamples[5] = uv + vec2(  offsetSize.x, 0.0) + (vogelDiskSample(5, 9, temporalAngle) * texelSize);
	uvSamples[6] = uv + vec2( -offsetSize.x, offsetSize.y) + (vogelDiskSample(6, 9, temporalAngle) * texelSize);
	uvSamples[7] = uv + vec2(0.0, offsetSize.y) + (vogelDiskSample(7, 9, temporalAngle) * texelSize);
	uvSamples[8] = uv + vec2(  offsetSize.x, offsetSize.y) + (vogelDiskSample(8, 9, temporalAngle) * texelSize);


    normalSamples[0] = texture2D(t, uvSamples[0]);
    normalSamples[1] = texture2D(t, uvSamples[1]);
    normalSamples[2] = texture2D(t, uvSamples[2]);
    normalSamples[3] = texture2D(t, uvSamples[3]);
    normalSamples[4] = texture2D(t, uvSamples[4]);
    normalSamples[5] = texture2D(t, uvSamples[5]);
    normalSamples[6] = texture2D(t, uvSamples[6]);
    normalSamples[7] = texture2D(t, uvSamples[7]);
    normalSamples[8] = texture2D(t, uvSamples[8]);

    float depthBias = 0.0001;
    
    if (normalSamples[0].a != vID && normalSamples[0].a != 0.0) {
        float depthAtSample = texture2D(d, uvSamples[0]).r + depthBias;
        if (gl_FragCoord.z > depthAtSample) {
           return 0.0;
        }
    }

    if (normalSamples[1].a != vID && normalSamples[1].a != 0.0) {
        float depthAtSample = texture2D(d, uvSamples[1]).r + depthBias;
        if (gl_FragCoord.z > depthAtSample) {
           return 0.0;
        }
    }

    if (normalSamples[2].a != vID && normalSamples[2].a != 0.0) {
        float depthAtSample = texture2D(d, uvSamples[2]).r + depthBias;
        if (gl_FragCoord.z > depthAtSample) {
           return 0.0;
        }
    }

    if (normalSamples[3].a != vID && normalSamples[3].a != 0.0) {
        float depthAtSample = texture2D(d, uvSamples[3]).r + depthBias;
        if (gl_FragCoord.z > depthAtSample) {
           return 0.0;
        }
    }


    if (normalSamples[4].a != vID && normalSamples[4].a != 0.0) {
        float depthAtSample = texture2D(d, uvSamples[4]).r + depthBias;
        if (gl_FragCoord.z > depthAtSample) {
           return 0.0;
        }
    }

    if (normalSamples[5].a != vID && normalSamples[5].a != 0.0) {
        float depthAtSample = texture2D(d, uvSamples[5]).r + depthBias;
        if (gl_FragCoord.z > depthAtSample) {
           return 0.0;
        }
    }

    if (normalSamples[6].a != vID && normalSamples[6].a != 0.0) {
        float depthAtSample = texture2D(d, uvSamples[6]).r + depthBias;
        if (gl_FragCoord.z > depthAtSample) {
           return 0.0;
        }
    }

    if (normalSamples[7].a != vID && normalSamples[7].a != 0.0) {
        float depthAtSample = texture2D(d, uvSamples[7]).r + depthBias;
        if (gl_FragCoord.z > depthAtSample) {
           return 0.0;
        }
    }

    if (normalSamples[8].a != vID && normalSamples[8].a != 0.0) {
        float depthAtSample = texture2D(d, uvSamples[8]).r + depthBias;
        if (gl_FragCoord.z > depthAtSample) {
           return 0.0;
        }
    }

    vec3 sobel_edge_h = normalSamples[2].rgb + (2.0*normalSamples[5].rgb) + normalSamples[8].rgb - (normalSamples[0].rgb + (2.0*normalSamples[3].rgb) + normalSamples[6].rgb);
  	vec3 sobel_edge_v = normalSamples[0].rgb + (2.0*normalSamples[1].rgb) + normalSamples[2].rgb - (normalSamples[6].rgb + (2.0*normalSamples[7].rgb) + normalSamples[8].rgb);

    float edgeNormal = sqrt(dot(sobel_edge_h, sobel_edge_h) + dot(sobel_edge_v, sobel_edge_v));
    return edgeNormal;
}
`);return{outline:new Y(`vec3 outline(vec3 outlineColor, vec3 contourColor, float outlineWidth, float contourWidth, float outlineThreshold, float contourThreshold, float outlineSmoothing, float contourFrequency, vec3 contourDirection, bool positionalLines, vec2 resolution, sampler2D normalMap, sampler2D depthMap, float pixelRatio, bool compensation, float mask, float alpha, out float calpha) {
                vec3 result = outlineColor;
                float resultAlpha = 0.0;

                vec3 N = normalize(vWNormal);
                vec2 nuv = (gl_FragCoord.xy / resolution);
                float sobelSample = compensation ? sobelSample(normalMap, depthMap, nuv, resolution, outlineWidth / 2., pixelRatio) : sobelSample(normalMap, depthMap, nuv, resolution, outlineWidth, pixelRatio);
                
                
                
                
                float outlineLow = outlineThreshold - outlineSmoothing;
                float outlineHigh = outlineThreshold + outlineSmoothing;
                resultAlpha = outlineHigh > outlineLow
                    ? smoothstep(outlineLow, outlineHigh, sobelSample)
                    : (sobelSample > outlineThreshold ? 1.0 : 0.0);

                
                

                float t = 1.0 - contourThreshold;
                if(positionalLines) {
                    vec3 NDir = position * contourDirection;
                    float NT = NDir.x + NDir.y + NDir.z;
                    float f  = fract(NT * contourFrequency * 0.01);
                    float df = fwidth(NT * contourFrequency);

                    float g = smoothstep(df * (contourWidth * 0.01), df * (contourWidth * 0.01 * 2.0), f);
                    if (g < 1.0 && resultAlpha == 0.0) {
                        result = contourColor;
                        resultAlpha = 1.0;
                    }
                 }
                 else {
                    vec3 NDir = N * contourDirection;
                    float NT = NDir.x + NDir.y + NDir.z;
                    float df = fwidth(NT * contourThreshold);
                    float f = sin(NT * 1.0 * contourFrequency);
                    float g = smoothstep(0.0, df * contourWidth, 1.0 - f);

                    if (df > (t * 0.5) && g < 1.0 && resultAlpha == 0.0) {
                        result = contourColor;
                        resultAlpha = 1.0 - g;
                    }
                 }

                 float lalpha = alpha * resultAlpha * mask;
                 calpha =  lalpha / clamp( lalpha + accumAlpha, 0.00001, 1.0 );
                 accumAlpha += ( 1.0 - accumAlpha ) * lalpha;
				 
                 return result;
             }`,[t])}})();var fn=class extends Ot{constructor(t,n,e,i,a,r,o,l,c,u,s,h,S,g,T,d,w,f){super("v3"),this.nodeType="Pattern",this.style=t,this.projection=n,this.axis=e,this.blending=i,this.offset=a,this.colorA=r,this.colorB=o,this.frequency=l,this.size=c,this.variation=u,this.smoothness=s,this.zigzag=h,this.rotation=S,this.vertical=g,this.horizontal=T,this.sides=d,this.isMask=f,this.alpha=w,this.calpha=`g${this.uuid.toString().replace(/-/g,"")}_calpha`}generate(t,n){if(t.isShader("fragment")){let e;switch(t.require("position"),t.requires.uv[0]=!0,t.require("normal"),t.requires.normal=!0,t.addFragmentVariable(this.calpha,"float"),this.style.value){case 0:default:e="circle";break;case 1:e="ring";break;case 2:e="polygon";break;case 3:e="xcross";break;case 4:e="diamond";break;case 5:e="checkerboard";break;case 6:e="line";break;case 7:e="wave"}let i=`g${this.uuid.toString().replace(/-/g,"")}`,a=new Y(`float hashwithoutsine12(vec2 p)
				{
					vec3 p3 = fract(vec3(p.xyx) * .1031);
					p3 += dot(p3, p3.yzx + 33.33);
					return fract((p3.x + p3.y) * p3.z);
				}`),r=new Y(`vec2 rotate_uv(in vec2 uv, float a, bool repeat) 
				{
					const float mid = 0.5;
					float radians = a * (PI / 180.0);
					vec2 rotated = vec2(
						cos(radians) * (uv.x - mid) + sin(radians) * (uv.y - mid) + mid,
						cos(radians) * (uv.y - mid) - sin(radians) * (uv.x - mid) + mid
					);
					return repeat ? fract(rotated): rotated;
				}`),o="";if(this.projection.value===4){let s=(h,S)=>{let g=this.style.value===2?", sides":"",T=`${e}(${h}, frequency, size, variation, smoothness_remapped, zigzag, rotation${g}) * ${S}`;return this.style.value===7?`${S} != 0.0 ? ${T} : 0.0`:T};o=`
				vec3 p = position;
				float factor = 0.0125;
				vec2 uv0 = fract(p.xy * factor);
				vec2 uv1 = fract(p.zy * factor);
				vec2 uv2 = fract(p.xz * factor);
				
				uv0 = rotate_uv(uv0 + offset, rotation, true);
				uv1 = rotate_uv(uv1 + offset, rotation, true);
				uv2 = rotate_uv(uv2 + offset, rotation, true);
	
				
				float exponent = (1.0 - blending) * 125.0 + 3.0;

				vec3 n = vObjectNormal;
				vec3 weights = abs(normalize(n));
				weights = pow(weights, vec3(exponent));
				weights /= dot(weights, vec3(1.0));
				float d0 = ${s("uv0","weights.z")};
				float d1 = ${s("uv1","weights.x")};
				float d2 = ${s("uv2","weights.y")};
				float draw = d0 + d1 + d2;
	
				vec2 custom_uv = uv0 * weights.z + uv1 * weights.x + uv2 * weights.y;
				`}else{let s=this.style.value===2?`${e}(custom_uv, frequency, size, variation, smoothness_remapped, zigzag, rotation, sides)`:`${e}(custom_uv, frequency, size, variation, smoothness_remapped, zigzag, rotation)`,h="";this.axis.value===0?h=`float radius = length(p);
					float theta = atan(p.y, p.z);
					float phi = acos(p.x / radius);`:this.axis.value===1?h=`float radius = length(p);
					float theta = atan(p.x, p.z);
					float phi = acos(p.y / radius);`:(this.axis.value,h=`float radius = length(p);
					float theta = atan(p.y, p.x);
					float phi = acos(p.z / radius);`);let S="";switch(this.projection.value){case 0:S="custom_uv = vUv.st;";break;case 1:case 3:default:break;case 2:S=`
							vec3 p = position;
							${h}
							custom_uv = vec2(theta, phi);
							custom_uv /= PI;
							`}o=`
				vec2 custom_uv;
				${S}
	
				custom_uv += offset;
				custom_uv = fract(custom_uv);
				custom_uv = rotate_uv(custom_uv, rotation, true);
	
				float draw = ${s};
				`}let l=new Y(`vec3 ${i}_pattern(vec3 normal, float blending, int style, vec2 offset, vec4 colorA, vec4 colorB, vec2 frequency, float size, float variation, float smoothness, float zigzag, float rotation, vec2 vertical, vec2 horizontal, int sides, bool isMask, float mask, float alpha, out float calpha) {
					const float TWO_PI = PI * 2.0;
					float smoothness_remapped = pow(smoothness, 5.0);	

					${o}

					
					vec4 color = mix(colorA, colorB, draw);
					color.a = clamp(color.a, 0.0, 1.0);

					
					color.a *= 
						step(vertical.x, custom_uv.y) * 
						step(custom_uv.y, vertical.y);
					color.a *= 
						step(horizontal.x, abs(custom_uv.x)) * 
						step(abs(custom_uv.x), horizontal.y);

					
					float lalpha = alpha * clamp(color.a, 0.0, 1.0) * mask;
					calpha = mix(lalpha / clamp(lalpha + accumAlpha, 0.00001, 1.0), lalpha, float(isMask));
					accumAlpha += (1.0 - accumAlpha) * lalpha * (1.0 - float(isMask));

					return clamp(color, 0.0, 1.0).rgb;
				}`,[r,a,fn.DrawFunctions.circle,fn.DrawFunctions.ring,fn.DrawFunctions.polygon,fn.DrawFunctions.cross,fn.DrawFunctions.diamond,fn.DrawFunctions.checkerboard,fn.DrawFunctions.line,fn.DrawFunctions.wave]),c=t.include(l),u=[];return u.push("normal"),u.push(this.blending.build(t,"f")),u.push(this.style.build(t,"i")),u.push(this.offset.build(t,"v2")),u.push(this.colorA.build(t,"v4")),u.push(this.colorB.build(t,"v4")),u.push(this.frequency.build(t,"v2")),u.push(this.size.build(t,"f")),u.push(this.variation.build(t,"f")),u.push(this.smoothness.build(t,"f")),u.push(this.zigzag.build(t,"f")),u.push(this.rotation.build(t,"f")),u.push(this.vertical.build(t,"v2")),u.push(this.horizontal.build(t,"v2")),u.push(this.sides.build(t,"i")),u.push(this.isMask.build(t,"b")),u.push(this.mask?`luminance(${this.mask.flow(t,"v3").result})`:"1.0"),u.push(this.alpha.build(t,"f")),u.push(this.calpha),t.format(c+"("+u.join(",")+")",this.getType(t),n)}return console.warn("PatterNode is not compatible with "+t.shader+" shader."),t.format("vec3(0.0)",this.getType(t),n)}},Ps=fn;Ps.DrawFunctions=(function(){let t=new Y(`float hashwithoutsine12(vec2 p) {
				vec3 p3 = fract(vec3(p.xyx) * 0.1031);
				p3 += dot(p3, p3.yzx + 33.33);
				return fract((p3.x + p3.y) * p3.z);
			}`),n=new Y(`vec2 tile_and_center(in vec2 uv, in vec2 frequency, in float variation, in float zigzag, in float rotation) {
                
                uv *= frequency;

                
                vec2 i = floor(uv);

                
                float row_offset = mod(i.y, 2.0);
                uv.x += row_offset * zigzag;
                vec2 f = fract(uv);

				
				
				
				
				
				
				

                f = f * 2.0 - 1.0;

				
				i = floor(uv);
				float rand = (hashwithoutsine12(i) * 5.0 + 1.0);
				float jitter = mix(1.0, rand, variation);
				f *= jitter;

                return f;
            }`,[t]);return{tileAndCenter:n,circle:new Y(`float circle(in vec2 uv, in vec2 frequency, in float size, in float variation, in float smoothness, in float zigzag, in float rotation) {
                vec2 f = tile_and_center(uv, frequency, variation, zigzag, rotation);
                return smoothstep(
                    -smoothness, 
                     smoothness, 
                     length(f) - size
                );
            }`,[n]),ring:new Y(`float ring(in vec2 uv, in vec2 frequency, in float size, in float variation, in float smoothness, in float zigzag, in float rotation) {
                vec2 f = tile_and_center(uv, frequency, variation, zigzag, rotation);

				float d = length(f);
                const float inner_width = 0.5;

                float outer = smoothstep(-smoothness, smoothness, d - size);
                float inner = smoothstep(-smoothness, smoothness, d - size * inner_width);
				return outer + (1.0 - inner);   
            }`,[n]),polygon:new Y(`float sdf_ngon(in vec2 p, in float r, in int n) {
                float an = (PI * 2.0) / float(n);
                float he = r * tan(0.5 * an);
                
                
                p = -p.yx; 
                float bn = an * floor((atan(p.y, p.x) + 0.5 * an) / an);
                vec2  cs = vec2(cos(bn), sin(bn));
                p = mat2(cs.x, -cs.y, cs.y, cs.x)*p;
            
                
                return length(p - vec2(r, clamp(p.y, -he, he))) * sign(p.x - r);
            }
            
            float polygon(in vec2 uv, in vec2 frequency, in float size, in float variation, in float smoothness, in float zigzag, in float rotation, in int sides) {
                vec2 f = tile_and_center(uv, frequency, variation, zigzag, rotation);
                return smoothstep(-smoothness, smoothness, sdf_ngon(f, size, sides));
            }`,[n]),cross:new Y(`float sdf_cross(in vec2 p, in vec2 b, float r ) {
                p = abs(p); 
				p = (p.y > p.x) ? p.yx : p.xy;
                vec2  q = p - b;
                float k = max(q.y, q.x);
                vec2  w = (k > 0.0) ? q : vec2(b.y - p.x, -k);
                return sign(k) * length(max(w, 0.0)) + r;
            }
            
            
            float xcross(in vec2 uv, in vec2 frequency, in float size, in float variation, in float smoothness, in float zigzag, in float rotation) {
                vec2 f = tile_and_center(uv, frequency, variation, zigzag, rotation);
                return smoothstep(-smoothness, smoothness, sdf_cross(f, vec2(size, size * 0.25), smoothness));
            }`,[n]),diamond:new Y(`float ndot(vec2 a, vec2 b) { 
                return a.x*b.x - a.y*b.y; 
            }
            
            float sdf_diamond(in vec2 p, in vec2 b) {
                p = abs(p);
                float h = clamp(ndot(b - 2.0 * p, b) / dot(b, b), -1.0, 1.0);
                float d = length(p - 0.5 * b * vec2(1.0 - h, 1.0 + h));
                return d * sign(p.x * b.y + p.y * b.x - b.x * b.y);
            }

            float diamond(in vec2 uv, in vec2 frequency, in float size, in float variation, in float smoothness, in float zigzag, in float rotation) {
                vec2 f = tile_and_center(uv, frequency, variation, zigzag, rotation);
	            return smoothstep(-smoothness, smoothness, sdf_diamond(f, vec2(size)));
            }`,[n]),checkerboard:new Y(`float checkerboard(in vec2 uv, in vec2 frequency, in float size, in float variation, in float smoothness, in float zigzag, in float rotation) {
                uv *= frequency;
                vec2 i = floor(uv);

                float offset = mod(i.y, 2.0);

                uv.x += offset + zigzag * offset;
                float x = floor(uv.x);
                
                return mod(x, 2.0);
            }`),line:new Y(`float line(in vec2 uv, in vec2 frequency, in float size, in float variation, in float smoothness, in float zigzag, in float rotation) {
                vec2 f = tile_and_center(uv, frequency, 0.0, zigzag, rotation);
				
				
				float row = floor(uv * frequency).y;
				float rand = hashwithoutsine12(vec2(row));
				float s = mix(size, size * rand, variation);

				return smoothstep(
					s - smoothness, 
					s + smoothness, 
					abs(f.y)
				);
            }`,[n]),wave:new Y(`
            float udf_cos(in vec2 p, in float a, in float b, in float c, in float d) {
                
                p = c * (p - vec2(d, a));
                
                const float TWO_PI = PI * 2.0;

                
                p.x = mod(p.x, TWO_PI); 
                if (p.x > PI) {
                    p.x = TWO_PI - p.x;
                }
            
                
                float xa = 0.0;
                float xb = TWO_PI;

                
                for (int i = 0; i < 24; i++) {
                    float x = 0.5 * (xa + xb);
                    float y = x - p.x + b * c * sin(x) * (p.y - b * c * cos(x));
                    if (y < 0.0) xa = x; 
                    else xb = x;
                }
                float x = 0.5 * (xa + xb);
                
                
                vec2 q = vec2(x, b * c * cos(x));
                return length(p - q) / c;
            }

            float wave(in vec2 uv, in vec2 frequency, in float size, in float variation, in float smoothness, in float zigzag, in float rotation) {
                float repeat = frequency.x;
                uv *= repeat;
                vec2 i = floor(uv);
                float row_offset = mod(i.y, 2.0);
                uv.x += row_offset * zigzag;
                vec2 f = vec2(uv.x, fract(uv.y));

                
                const float amplitude = 0.125;
                float wave_frequency = frequency.y * 0.1;
                float distance_estimate = udf_cos(f, 0.50, amplitude, wave_frequency * (2.0 * PI), 0.0);

				
				float rand = hashwithoutsine12(vec2(i.y));
				float s = mix(size, size * rand, variation);

                return smoothstep(-smoothness, smoothness, distance_estimate - s * 0.5);
            }`)}})();var ba=class extends Ot{constructor(t,n,e,i,a,r,o,l,c=!0){super("v3"),this.nodeType="Rainbow",this.filmThickness=t,this.movement=n,this.wavelengths=e,this.noiseStrength=i,this.noiseScale=a,this.offset=r,this.isMask=l,this.alpha=o,this.noiseEnabled=c,this.calpha=`g${this.uuid.toString().replace(/-/g,"")}_calpha`}generate(t,n){if(t.require("vWorldViewDir"),t.require("worldNormal"),t.isShader("fragment")){t.requires.uv[0]=!0,t.addFragmentVariable(this.calpha,"float");let e=t.include(this.noiseEnabled?ba.Nodes.rainbow:ba.Nodes.rainbowNN),i=[];return i.push(this.filmThickness.build(t,"f")),i.push(this.movement.build(t,"f")),i.push(this.wavelengths.build(t,"v3")),i.push(this.noiseStrength.build(t,"f")),i.push(this.noiseScale.build(t,"f")),i.push(this.offset.build(t,"v3")),i.push(this.isMask.build(t,"b")),i.push(this.mask?`luminance(${this.mask.flow(t,"v3").result})`:"1.0"),i.push(this.alpha.build(t,"f")),i.push(this.calpha),t.format(e+"("+i.join(",")+")",this.getType(t),n)}return console.warn("RainbowNode is not compatible with "+t.shader+" shader."),t.format("vec3( 0.0 )",this.getType(t),n)}},Ds=ba;Ds.Nodes=(function(){let t=new Y(`vec3 attenuation(vec3 wavelengths, float filmThickness, float movement, float noiseStrength, float noiseScale, vec3 offset) {
				float f = 0.0;

				if (noiseStrength != 0.0) {
					vec3 st = position / noiseScale;
					float noise = simplexFast(1.6 * st + vec3(1.8, 1.5, 1.9) * simplexFast(st) + vec3(1.7, 9.2, 1.0));
					f = noise * noiseStrength;
				}

				vec3 waves = wavelengths * vec3(1.0, 0.8, 0.6) + 1.0;
				float angle = dot(normalize(vWorldViewDir + (offset * -0.001)), normalize(vWNormal));

				mediump vec3 color = cos((((filmThickness + f) / waves) * angle) + movement);
				return .5 + .5 * color;
			 }`,[Ue.simplexFast]),n=new Y(`vec3 rainbow(float filmThickness, float movement, vec3 wavelengths, float noiseStrength, float noiseScale, vec3 offset, bool isMask, float mask, float alpha, out float calpha) {
				mediump vec3 res = clamp(attenuation(wavelengths, filmThickness, movement, noiseStrength, noiseScale, offset), 0.0, 2.0);

				float rainbowContribution = clamp(res.r + res.g + res.b, 0.0, 1.0);

				float lalpha = alpha * rainbowContribution * mask;
				calpha = mix(lalpha / clamp(lalpha + accumAlpha, 0.00001, 1.0), lalpha, float(isMask));
				accumAlpha += (1.0 - accumAlpha) * lalpha * (1.0 - float(isMask));

				return res;
			 }`,[t]),e=new Y(`vec3 attenuationNN(vec3 wavelengths, float filmThickness, float movement, float noiseStrength, float noiseScale, vec3 offset) {
				vec3 waves = wavelengths * vec3(1.0, 0.8, 0.6) + 1.0;
				float angle = dot(normalize(vWorldViewDir + (offset * -0.001)), normalize(vWNormal));

				mediump vec3 color = cos(((filmThickness / waves) * angle) + movement);
				return .5 + .5 * color;
			 }`);return{rainbow:n,rainbowNN:new Y(`vec3 rainbowNN(float filmThickness, float movement, vec3 wavelengths, float noiseStrength, float noiseScale, vec3 offset, bool isMask, float mask, float alpha, out float calpha) {
				mediump vec3 res = clamp(attenuationNN(wavelengths, filmThickness, movement, noiseStrength, noiseScale, offset), 0.0, 2.0);

				float rainbowContribution = clamp(res.r + res.g + res.b, 0.0, 1.0);

				float lalpha = alpha * rainbowContribution * mask;
				calpha = mix(lalpha / clamp(lalpha + accumAlpha, 0.00001, 1.0), lalpha, float(isMask));
				accumAlpha += (1.0 - accumAlpha) * lalpha * (1.0 - float(isMask));

				return res;
			 }`,[e])}})();var Ls=class extends Ot{constructor(t,n,e,i,a,r,o,l,c,u){super("v3"),this.nodeType="Toon",this.positioning=t,this.colors=n,this.steps=e,this.source=i,this.isWorldSpace=a,this.noiseStrength=r,this.noiseScale=o,this.shadowColor=l,this.offset=c,this.alpha=u,this.calpha=`g${this.uuid.toString().replace(/-/g,"")}_calpha`}generate(t,n){if(t.require("worldNormal"),t.require("worldPosition"),t.isShader("fragment")){t.define("COLORS_MAX",10),t.addFragmentVariable(this.calpha,"float");let e=t.include(Ls.Nodes.toon),i=[];return i.push(this.positioning.build(t,"i")),i.push(this.colors.build(t,"v4[]")),i.push(this.steps.build(t,"f[]")),i.push(this.source.build(t,"v3")),i.push(this.isWorldSpace.build(t,"b")),i.push(this.noiseStrength.build(t,"f")),i.push(this.noiseScale.build(t,"f")),i.push(this.shadowColor.build(t,"v4")),i.push(this.offset.build(t,"v3")),i.push(this.mask?`luminance(${this.mask.flow(t,"v3").result})`:"1.0"),i.push(this.alpha.build(t,"f")),i.push(this.calpha),t.format(e+"("+i.join(",")+")",this.getType(t),n)}return console.warn("ToonNode is not compatible with "+t.shader+" shader."),t.format("vec3( 0.0 )",this.getType(t),n)}},Us=Ls;Us.Nodes=(function(){let t=new Y(`float rand(float n) {
				return fract(sin(n) * 43758.5453123);
			}`),n=new Y(`float hash1(float p) { 
				p = fract(p * 0.011); 
				p *= p + 7.5; 
				p *= p + p; 
				return fract(p); 
			}`),e=new Y(`float valueNoise(vec3 x) {
				const vec3 step = vec3(110, 241, 171);
			
				vec3 i = floor(x);
				vec3 f = fract(x);
			 
				
				
				float n = dot(i, step);
			
				vec3 u = f * f * (3.0 - 2.0 * f);
				return mix(mix(mix( hash1(n + dot(step, vec3(0, 0, 0))), hash1(n + dot(step, vec3(1, 0, 0))), u.x),
							   mix( hash1(n + dot(step, vec3(0, 1, 0))), hash1(n + dot(step, vec3(1, 1, 0))), u.x), u.y),
						   mix(mix( hash1(n + dot(step, vec3(0, 0, 1))), hash1(n + dot(step, vec3(1, 0, 1))), u.x),
							   mix( hash1(n + dot(step, vec3(0, 1, 1))), hash1(n + dot(step, vec3(1, 1, 1))), u.x), u.y), u.z);
			}`,[n]),i=new Y(`vec3 hash3(vec3 x) {
				x = vec3(dot(x,vec3(127.1, 311.7, 74.7)),
						 dot(x,vec3(269.5, 183.3, 246.1)),
						 dot(x,vec3(113.5, 271.9, 124.6)));
			
				return fract(sin(x)*43758.5453123);
			}`),a=new Y(`vec3 voronoiNoise(in vec3 x)
			{
				vec3 p = floor(x);
				vec3 f = fract(x);

				float id = 0.0;
				vec2 res = vec2(100.0);

				for(int k=-1; k<=1; k++)
				for(int j=-1; j<=1; j++)
				for(int i=-1; i<=1; i++)
				{
					vec3 b = vec3(float(i), float(j), float(k));

					
					vec3 r = vec3(b) - f + hash3(p + b);
					float d = dot(r, r);

					if (d < res.x)
					{
						id = dot(p + b, vec3(1.0, 57.0, 113.0));
						res = vec2(d, res.x);			
					}
					else if (d < res.y)
					{
						res.y = d;
					}
				}

				return vec3(sqrt(res), abs(id));
			}
			`,[i]);return{toon:new Y(`vec3 toon(int positioning, vec4 colors[COLORS_MAX], float steps[COLORS_MAX], vec3 source, bool isWorldSpace, float noiseStrength, float noiseScale, vec4 shadowColor, vec3 offset, float mask, float alpha, out float calpha) {
				float t = 0.0;
				float shadow = 1.0;

				if (positioning == 0) {

					
					#if (defined(PHONG) || defined(LAMBERT) || defined(STANDARD))

						
						const vec3 weights = vec3(0.2125, 0.7154, 0.0721);
						vec3 lpos;
						vec3 l;
						float dproduct;

						#if (NUM_POINT_LIGHTS > 0)

							#if defined(USE_SHADOWMAP) && (NUM_POINT_LIGHT_SHADOWS > 0)
								PointLightShadow pointLightShadow;
							#endif 

							#pragma unroll_loop_start
							for (int i = 0; i < NUM_POINT_LIGHTS; i++) {
								
								lpos = (inverse(viewMatrix) * vec4(pointLights[UNROLLED_LOOP_INDEX].position, 1.0)).xyz;
								l = normalize(lpos - worldPosition);
								
								dproduct = dot(l, normalize(worldNormal)) * 0.5 + 0.5;
								
								
								

								t = max(t, dproduct);

								
								#if defined(USE_SHADOWMAP) && (UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS)
									pointLightShadow = pointLightShadows[UNROLLED_LOOP_INDEX];
									shadow *= getPointShadow( 
											pointShadowMap[UNROLLED_LOOP_INDEX], 
											pointLightShadow.shadowMapSize,
											pointLightShadow.shadowIntensity,
											pointLightShadow.shadowBias, 
											pointLightShadow.shadowRadius,
											vPointShadowCoord[UNROLLED_LOOP_INDEX], 
											pointLightShadow.shadowCameraNear, 
											pointLightShadow.shadowCameraFar);
								#endif
							}
							#pragma unroll_loop_end

						#endif

						#if NUM_DIR_LIGHTS > 0 
							
							#if defined(USE_SHADOWMAP) && (NUM_DIR_LIGHT_SHADOWS > 0)
								DirectionalLightShadow directionalLightShadow;
							#endif 

							#pragma unroll_loop_start
							for (int i = 0; i < NUM_DIR_LIGHTS; i++) {
								
								l = (inverse(viewMatrix) * vec4(directionalLights[UNROLLED_LOOP_INDEX].direction, 0.0)).xyz;
		
								dproduct = dot(l, normalize(worldNormal)) * 0.5 + 0.5;
								t = max(t, dproduct);

								
								#if defined(USE_SHADOWMAP) && (UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS)
									directionalLightShadow = directionalLightShadows[UNROLLED_LOOP_INDEX];
									shadow *= getShadow( 
										UNROLLED_LOOP_INDEX,
										directionalShadowMap[UNROLLED_LOOP_INDEX], 
										directionalLightShadow.shadowMapSize,
										directionalLightShadow.shadowIntensity,
										directionalLightShadow.shadowBias, 
										directionalLightShadow.shadowRadius, 
										vDirectionalShadowCoord[UNROLLED_LOOP_INDEX]);
								#endif
							}
							#pragma unroll_loop_end

						#endif

						#if NUM_SPOT_LIGHTS > 0 
							
							#if defined(USE_SHADOWMAP) && (NUM_SPOT_LIGHT_SHADOWS > 0)
								SpotLightShadow spotLightShadow;
							#endif 

							#pragma unroll_loop_start
							for (int i = 0; i < NUM_SPOT_LIGHTS; i++) {
								lpos = (inverse(viewMatrix) * vec4(spotLights[UNROLLED_LOOP_INDEX].position, 1.0)).xyz;
								l = normalize(lpos - worldPosition);
								
								dproduct = dot(l, normalize(worldNormal)) * 0.5 + 0.5;
								t = max(t, dproduct);

								
								#if defined(USE_SHADOWMAP) && (UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS)
									spotLightShadow = spotLightShadows[UNROLLED_LOOP_INDEX];
									shadow *= getShadow(
										UNROLLED_LOOP_INDEX,
										spotShadowMap[UNROLLED_LOOP_INDEX], 
										spotLightShadow.shadowMapSize,
										spotLightShadow.shadowIntensity,
										spotLightShadow.shadowBias, 
										spotLightShadow.shadowRadius, 
										vSpotLightCoord[UNROLLED_LOOP_INDEX]);
								#endif
							}
							#pragma unroll_loop_end

						#endif

						t = clamp(t, 0.0, 1.0);
				
					#endif

				} else if (positioning == 1) {
					
					vec3 origin = mix(position, worldPosition, float(isWorldSpace));
					vec3 direction = normalize(source - origin);
					t = dot(direction, normalize(worldNormal)) * 0.5 + 0.5;	

				} else {

					vec3 origin = worldPosition;
					vec3 source = cameraPosition - offset;
					vec3 direction = normalize(source - origin);
					t = dot(direction, normalize(worldNormal)) * 0.5 + 0.5;	
					
				}

				if (noiseStrength > 0.0) {
					
					vec3 st = position / noiseScale;
					
					
					float noise = 1.0 - voronoiNoise(st).x;

					
					

					
					
					
					
					
					
					
					

					t += noise * noiseStrength;
				}

				t = clamp(t, 0.0, 1.0);

				
				float p;
				vec4 color = colors[0];
				for (int i = 1; i < COLORS_MAX; i++) {
					p = clamp((t - steps[i-1]) / (steps[i] - steps[i-1]), 0.0, 1.0);
					color = mix(color, colors[i], smoothstep(0.0, 1.0, p));
				}

				
				if (positioning == 0) {

					vec3 blendedShadow = mix(color.rgb, shadowColor.rgb, shadowColor.a);
					color.rgb = mix(blendedShadow, color.rgb, shadow);
				
				}

				
				float lalpha = alpha * color.a * mask;
				calpha =  lalpha / clamp(lalpha + accumAlpha, 0.00001, 1.0);
				accumAlpha += (1.0 - accumAlpha) * lalpha;

				return color.xyz;

            }`,[Ue.simplexFast,t,e,a])}})();var Ns=class extends Ot{constructor(t){super("v3"),this.nodeType="VertexColor",this.alpha=t,this.calpha=`g${this.uuid.toString().replace(/-/g,"")}_calpha`}generate(t,n){if(t.isShader("fragment")){t.requires.color[0]=!0;let e=t.include(Ns.Nodes.vertexColorLayer);t.addFragmentVariable(this.calpha,"float");let i=[];return i.push("vColor"),i.push(this.mask?`luminance(${this.mask.build(t,"v3")})`:"1.0"),i.push(this.alpha.build(t,"f")),i.push(this.calpha),t.format(e+"("+i.join(",")+")",this.getType(t),n)}return console.warn("VertexColorNode is not compatible with "+t.shader+" shader."),t.format("vec3( 0.0 )",this.getType(t),n)}},Is=Ns;Is.Nodes={vertexColorLayer:new Y(`vec3 vertexColorLayer(vec4 vcolor, float mask, float alpha, out float calpha) {
				float lalpha = alpha * mask * vcolor.a;
				calpha =  lalpha / clamp(lalpha + accumAlpha, 0.00001, 1.0);
				accumAlpha += (1.0 - accumAlpha) * lalpha;

				return vcolor.rgb;
			}`)};var sa,wa=((sa=wa||{}).NOISE="noise",sa.MAP="map",sa),Os=class extends Ot{constructor(t,n,e,i,a,r,o,l,c,u,s){super("v3"),this.displacementTypeIndex=new kt(0),this.nodeType="VertexDisplacement",this.intensity=t,this.movementOrTexture=n,Object.values(wa)[this.displacementTypeIndex.value]==="map"&&(this.mat=new hs(this.movementOrTexture.value.matrix)),this.cropOrOffset=e,this.scale=u,this.noiseFunctionIndex=s,this.voronoiStyle=i,this.smoothness=a,this.seed=r,this.highCut=o,this.lowCut=l,this.quality=c}generate(t,n){if(t.isShader("vertex")){t.define("USE_LAYER_DISPLACE");let e,i=[];switch(i.push("displaced_position"),i.push("displaced_normal"),Object.values(wa)[this.displacementTypeIndex.value]){case"map":e=t.include(Os.Nodes.map),i.push(this.movementOrTexture.getTexture(t,"t")),i.push("uv"),i.push(this.cropOrOffset.build(t,"f")),this.mat&&i.push(this.mat.build(t,"mat3"));break;case"noise":{let a=["simplexPrecise","simplexFractal","simplexAshima","fbm","perlin","voronoi"][this.noiseFunctionIndex.value],r=new Y(`vec3 orthogonal(vec3 v) {
							return normalize(abs(v.x) > abs(v.z) ? vec3(-v.y, v.x, 0.0) : vec3(0.0, -v.z, v.y));
						}`),o=new Y(`vec3 distorted(vec3 p, vec3 n, float scale, float intensity, vec3 offset, float neighbour_offset, float movement, int voronoiStyle, float smoothness, float seed, float highCut, float lowCut, int quality) {
							${a=="voronoi"?`
					float v = ${a}((p + offset) * scale * 0.001 + neighbour_offset + (movement * 0.1), voronoiStyle, smoothness, seed, quality);
					v = remap(v, lowCut, highCut, 0.0, 1.0);
					v = smax(v, 0.0, smoothness * 0.25);
					v = smin(v, 1.0, smoothness * 0.25);

					return p + n * v * intensity;
					`:`
					return p + n * ${a}((p + offset) * scale * 0.001 + neighbour_offset + (movement * 0.1)) * intensity;
					`}
						}`,[Ue.simplexPrecise,Ue.simplexFractal,Ue.simplexAshima,Ue.fbm,Ue.perlin,Ue.voronoi]),l=new Y(`vec3 vertexDisplacementNoise(vec3 position, vec3 normal, float scale, vec3 offset, float movement, int voronoiStyle, float smoothness, float seed, float highCut, float lowCut, int quality, float intensity, out vec3 displaced_normal) {
							vec3 displaced_position = distorted(position, normal, scale, intensity, offset, neighbor_offset, movement, voronoiStyle, smoothness, seed, highCut, lowCut, quality);
							vec3 tangent1 = orthogonal(normal);
							vec3 tangent2 = normalize(cross(normal, tangent1));

                            
                            
                            
                            
                            
							vec3 nearby1 = position + tangent1;
							vec3 nearby2 = position + tangent2;
							vec3 distorted1 = distorted(nearby1, normal, scale, intensity, offset, neighbor_offset, movement, voronoiStyle, smoothness, seed, highCut, lowCut, quality);
							vec3 distorted2 = distorted(nearby2, normal, scale, intensity, offset, neighbor_offset, movement, voronoiStyle, smoothness, seed, highCut, lowCut, quality);
							displaced_normal = normalize(cross(distorted1 - displaced_position, distorted2 - displaced_position));
							return displaced_position;
						}`,[o,r]);e=t.include(l),i.push(this.scale.build(t,"f")),i.push(this.cropOrOffset.build(t,"v3")),i.push(this.movementOrTexture.build(t,"f")),i.push(this.voronoiStyle.build(t,"i")),i.push(this.smoothness.build(t,"f")),i.push(this.seed.build(t,"f")),i.push(this.highCut.build(t,"f")),i.push(this.lowCut.build(t,"f")),i.push(this.quality.build(t,"i"));break}}return i.push(this.intensity.build(t,"f")),i.push("displaced_normal"),t.format(e+"("+i.join(",")+")",this.getType(t),n)}return console.warn("VertexDisplacementNode is not compatible with "+t.shader+" shader."),t.format("vec3( 0.0 )",this.getType(t),n)}},Fs=Os;Fs.Nodes=(function(){let t=new Y(`vec3 orthogonal(vec3 v) {
				return normalize(abs(v.x) > abs(v.z) ? vec3(-v.y, v.x, 0.0) : vec3(0.0, -v.z, v.y));
			}`),n=new Y(`float displacementMapTexture(sampler2D tex, float crop, vec2 uv, mat3 mat, vec2 offset) {
				vec2 uvs = (mat * vec3(uv * 2.0 - 1.0, 1.0) / 2.0 + 0.5).xy + offset;
				vec4 tmp = texture2D(tex, uvs);
				vec3 col = tmp.rgb;
				if (crop > 0.5) {
					if ( uvs.x < 0.0 || uvs.x > 1.0 || uvs.y < 0.0 || uvs.y > 1.0 )  {
						return 0.0;
					}
				}
				return col.r;
			}`);return{map:new Y(`vec3 vertexDisplacementMap(vec3 position, vec3 normal, sampler2D tex, vec2 uv, float crop, mat3 mat, float intensity, out vec3 displaced_normal) {
				vec3 displaced_position = position + normal * displacementMapTexture(tex, crop, uv, mat, vec2(0.0)) * intensity;
				vec3 tangent1 = normalize(orthogonal(normal));
				vec3 tangent2 = normalize(cross(normal, tangent1));
				vec3 nearby1 = position + tangent1 * 0.1;
				vec3 nearby2 = position + tangent2 * 0.1;
				vec3 distorted1 = nearby1 + normal * displacementMapTexture(tex, crop, uv, mat, vec2(neighbor_offset)) * intensity;
				vec3 distorted2 = nearby2 + normal * displacementMapTexture(tex, crop, uv, mat, vec2(neighbor_offset)) * intensity;
				displaced_normal = normalize(cross(distorted1 - displaced_position, distorted2 - displaced_position));
				return displaced_position;
			}`,[t,n])}})();var ot={normalRenderTarget:new nn,normalRenderTargetDepth:new nn,normalViewRenderTarget:new nn,transmissionRenderTarget:new nn,aspectRatio:new Ae,transmissionSize:new Ae(2048,2048),transmissionRenderTargetDepth:new nn,aoRenderTarget:new nn,aoEnabled:new Pe,pixelRatioNode:new X(1),resolution:new Ae,penumbraSize:new Rn(Zn,.5),frameIndex:new kt(0),transmissionLod:new kt(2),taaEnabled:new Pe(!0)};for(let t of Object.values(ot))t.isRenderGlobal=!0;var Jd={textureBicubic:new Y(`float w0( float a ) {
            return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
        }
    
        float w1( float a ) {
            return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
        }
    
        float w2( float a ){
            return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
        }
    
        float w3( float a ) {
            return ( 1.0 / 6.0 ) * ( a * a * a );
        }
    
        
        float g0( float a ) {
            return w0( a ) + w1( a );
        }
    
        float g1( float a ) {
            return w2( a ) + w3( a );
        }
    
        
        float h0( float a ) {
            return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
        }
    
        float h1( float a ) {
            return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
        }
    
        vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
            uv = uv * texelSize.zw + 0.5;
    
            vec2 iuv = floor( uv );
            vec2 fuv = fract( uv );
    
            float g0x = g0( fuv.x );
            float g1x = g1( fuv.x );
            float h0x = h0( fuv.x );
            float h1x = h1( fuv.x );
            float h0y = h0( fuv.y );
            float h1y = h1( fuv.y );
    
            vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
            vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
            vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
            vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
    
            return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) + 
                   g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
        }

        vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
            vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
            vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
            vec2 fLodSizeInv = 1.0 / fLodSize;
            vec2 cLodSizeInv = 1.0 / cLodSize;
            vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
            vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
            return mix( fSample, cSample, fract( lod ) );
        }`)},zs=class extends Ot{constructor(t,n,e,i,a,r,o,l){super("v3"),this.nodeType="Transmission",this.thickness=t,this.ior=n,this.roughness=e,this.transmissionSamplerSize=i,this.transmissionSamplerMap=a,this.transmissionDepthMap=r,this.aspectRatio=o,this.alpha=l,this.calpha=`g${this.uuid.toString().replace(/-/g,"")}_calpha`}generate(t,n){if(t.extensions.shaderTextureLOD=!0,t.extensions.derivatives=!0,t.isShader("fragment")){t.define("NUM_SAMPLES",6),t.define("BLUR_SLOD",Math.pow(2,ot.transmissionLod.value)),t.require("worldPosition"),t.requires.worldNormal=!0,t.requires.modelMatrix=!0,t.requires.projectionMatrix=!0,t.addFragmentVariable(this.calpha,"float");let e=t.include(zs.Nodes.transmission),i=[];return i.push(this.thickness.build(t,"f")),i.push(this.ior.build(t,"f")),i.push(this.roughness.build(t,"f")),i.push(this.transmissionSamplerSize.build(t,"v2")),i.push(this.transmissionSamplerMap.getTexture(t,"t")),i.push(this.transmissionDepthMap.getTexture(t,"t")),i.push(this.aspectRatio.build(t,"v2")),i.push("normal"),i.push(this.mask?`luminance(${this.mask.flow(t,"v3").result})`:"1.0"),i.push(this.alpha.build(t,"f")),i.push(this.calpha),t.format(e+"("+i.join(",")+")",this.getType(t),n)}return console.warn("TransmissionNode is not compatible with "+t.shader+" shader."),t.format("vec3( 0.0 )",this.getType(t),n)}},Na=zs;Na.Nodes=(function(){let t=new Y(`vec3 blur(sampler2D sp, vec2 U, vec2 scale, float lod, sampler2D dm, vec2 unrefractedU, vec2 aspectRatio) {
                
                

				
				if (lod == 0.0) {
					#ifdef TEXTURE_LOD_EXT
					return texture2DLodEXT( sp, U, 0.0).rgb;
					#else
					return textureLod( sp, U, 0.0).rgb;
					#endif
				}
				
				vec2 texelSize = vec2(1.0) / resolution;
                vec2 halton = haltonSequence[frameIndex];
                float temporalOffset = getNoiseInterleavedGradient(gl_FragCoord.xy + halton);
                float temporalAngle  = temporalOffset * PI2;
				vec3 res = vec3(0.0);
                vec2 uv = vec2(0.0);
                vec2 offset = vec2(0.0);
                vec2 vogelSample = vec2(0.0);
                for (int i = 0; i < NUM_SAMPLES; i++) {
                    vogelSample =  vogelDiskSample(i, NUM_SAMPLES, temporalAngle) * texelSize;
                    offset = vogelSample * scale * (lod * 10.0); 
                    uv = U + offset;
                    float opaqueDepth = unpackRGBAToDepth(textureLod(dm, uv, lod));
                    if (opaqueDepth != 0.0 && opaqueDepth < gl_FragCoord.z) {
                        uv = unrefractedU;
                        lod = lod > 4.0 ? lod : lod / 2.0;
                    }
                    res += textureLod(sp, uv, lod).rgb;
                }
                return res / float(NUM_SAMPLES);
            }`),n=new Y(`vec3 getVolumeTransmissionRay( vec3 n, vec3 v, float thickness, float ior, mat4 modelMatrix ) {
		        
		        vec3 refractionVector = refract( -v,  n, 1.0 / max(ior, 1e-5) );
		        
				
		        vec3 modelScale;
		        modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		        modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		        modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );

		        
		        return refractionVector * thickness * modelScale;
	        }`),e=new Y(`float applyIorToRoughness( float roughness, float ior ) {
				// Scale roughness with IOR so that an IOR of 1.0 results in no microfacet refraction and
				// an IOR of 1.5 results in the default amount of microfacet refraction.
				return roughness * clamp( 2.0 * abs(ior - 1.0), 0.0, 1.0 );
			}`),i=new Y(`vec3 getTransmissionSample( vec2 fragCoord, float roughness, float ior, vec2 transmissionSamplerSize, sampler2D transmissionSamplerMap, sampler2D transmissionDepthMap, vec2 unrefractedCoords, vec2 aspectRatio) {
				
				
				#ifdef IS_THREEJS_EXPORT
					float lod = log2(transmissionSamplerSize.x) * applyIorToRoughness(roughness / 5.0, ior);
					return textureBicubic(transmissionSamplerMap, fragCoord.xy, lod).rgb;
				#else
					float framebufferLod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
					float lod = applyIorToRoughness(roughness, ior);
					return blur(transmissionSamplerMap, fragCoord, vec2(lod), min(framebufferLod / 5.5, 8.5), transmissionDepthMap, unrefractedCoords, aspectRatio);
				#endif
			}`,[Jd.textureBicubic,e,t]),a=new Y(`vec3 getIBLVolumeRefraction( vec3 n, vec3 v, float roughness, vec3 position, mat4 modelMatrix, mat4 viewMatrix, mat4 projMatrix, float ior, float thickness, vec2 transmissionSamplerSize, sampler2D transmissionSamplerMap, sampler2D transmissionDepthMap, vec2 aspectRatio ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;

				
				vec4 ndcPos = projMatrix * viewMatrix *  vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;

				vec4 ndcPosUnrefracted = projMatrix * viewMatrix * vec4(position, 1.0 );
				vec2 unrefractedCoords = ndcPosUnrefracted.xy / ndcPosUnrefracted.w;
				unrefractedCoords += 1.0;
				unrefractedCoords /= 2.0;

				
				return getTransmissionSample( refractionCoords, roughness, ior, transmissionSamplerSize, transmissionSamplerMap, transmissionDepthMap, unrefractedCoords, aspectRatio );
    		}`,[i,n]);return{getIBLVolumeRefraction:a,transmission:new Y(`vec3 transmission(float thickness, float ior, float roughness, vec2 transmissionSamplerSize, sampler2D transmissionSamplerMap, sampler2D transmissionDepthMap, vec2 aspectRatio, vec3 normal, float mask, float alpha, out float calpha) {
                vec3 v = vec3(0.);
                if (isOrthographic) {
                    v = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
                } else {
                    v = normalize(vWPosition - cameraPosition);
                }
                vec3 transmission = getIBLVolumeRefraction(vWNormal, -v, roughness,  vWPosition, modelMatrix, viewMatrix, projectionMatrix, ior, thickness, transmissionSamplerSize, transmissionSamplerMap, transmissionDepthMap, aspectRatio );
                
				float lalpha = alpha * mask;
				calpha =  lalpha / clamp( lalpha + accumAlpha, 0.00001, 1.0 );
				accumAlpha += ( 1.0 - accumAlpha ) * alpha;

				return transmission;
            }`,[a])}})();var Yn={dHdxy:new Y(`vec2 dHdxy(sampler2D bumpMap, vec2 bumpMapUv, float bumpScale) {

            
            vec2 dSTdx = dFdx(bumpMapUv);

            
            vec2 dSTdy = dFdy(bumpMapUv);
            
            
            float Hll = bumpScale * luminance(texture(bumpMap, bumpMapUv).rgb);
            float dBx = bumpScale * luminance(texture(bumpMap, bumpMapUv + dSTdx).rgb) - Hll;
            float dBy = bumpScale * luminance(texture(bumpMap, bumpMapUv + dSTdy).rgb) - Hll;
            
            return vec2( dBx, dBy );
        }`),perturbNormalArb:new Y(`vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
            vec3 vSigmaX = dFdx( surf_pos.xyz );
            vec3 vSigmaY = dFdy( surf_pos.xyz );
            vec3 vN = surf_norm; 
            
            vN = normalize(vN);

            vec3 R1 = cross( vSigmaY, vN );
            vec3 R2 = cross( vN, vSigmaX );

            R1 = normalize(R1);
            R2 = normalize(R2);
    
            float fDet = dot( vSigmaX, R1 ) * faceDirection;
    
            vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
            return normalize( abs( fDet ) * vN - vGrad );
        }`)},Un={spe_fogMode:new st(0),spe_fogHeightParams:new st(new Mt(.005,.01,0))},gi=`
#include <fog_pars_fragment>
#ifdef USE_FOG
	uniform float spe_fogMode;
	uniform vec3 spe_fogHeightParams;

	// Analytic optical depth of an exponential height-fog layer along the
	// camera->fragment ray (see FogChunk.ts). fogWorldDelta = fragment -
	// camera in WORLD space, fogDist = its length. With x = falloff *
	// fogWorldDelta.y the integral collapses to camDensity * fogDist * F(x),
	// F(x) = (1 - e^-x)/x. F is evaluated on a sign-preserving |x| >= 1e-4:
	// that keeps F's x->0 limit of 1 (horizontal rays / falloff 0 degrade to
	// classic exponential fog) without a branch — deliberate, because the
	// WGSL twins' select() evaluates BOTH sides, so a guarded division, not
	// a branch, is what actually prevents inf/NaN there, and all four
	// implementations stay line-for-line identical.
	float speHeightFogFactor(const in vec3 fogWorldDelta, const in float fogDist) {
		float density = spe_fogHeightParams.x;
		float falloff = spe_fogHeightParams.y;
		float relY = cameraPosition.y - spe_fogHeightParams.z;
		// Density at the camera's own height, overflow-clamped: far below
		// the fog base the exponent explodes; the fog factor saturates to 1
		// long before, so the clamp is invisible.
		float camDensity = density * exp(clamp(-falloff * relY, -60.0, 60.0));
		float x = clamp(falloff * fogWorldDelta.y, -60.0, 60.0);
		float xSafe = (x >= 0.0 ? 1.0 : -1.0) * max(abs(x), 1e-4);
		float opticalDepth =
			camDensity * fogDist * (1.0 - exp(-xSafe)) / xSafe;
		return 1.0 - exp(-max(opticalDepth, 0.0));
	}
#endif
`,_i=`
#ifdef USE_FOG
	float speFogLinear = smoothstep(fogNear, fogFar, vFogDepth);
	vec3 speFogViewPos = -vViewPosition;
	float speFogDist = length(speFogViewPos);
	vec3 speFogWorldDelta = speFogViewPos * mat3(viewMatrix);
	float speFogHeight = speHeightFogFactor(speFogWorldDelta, speFogDist);
	float speFogWLinear = 1.0 - step(0.5, spe_fogMode) + step(1.5, spe_fogMode);
	float speFogWHeight = step(0.5, spe_fogMode);
	float speFogFactor = 1.0 -
		(1.0 - speFogLinear * speFogWLinear) *
			(1.0 - speFogHeight * speFogWHeight);
	gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, speFogFactor);
#endif
`,Ea=class extends ue{constructor(){super("standard"),this.metalnessMapChannel="b",this.roughnessMapChannel="luminance",this.nodeType="Standard",this.color=new Yt(Ke),this.roughness=new X(.3),this.metalness=new X(0),this.reflectivity=new X(.5),this.previousModelViewMatrix=new sn,this.previouseProjectionMatrix=new sn,this.shadingAlpha=new X(1),this.shadingBlend=new kt(0),this.occlusion=new Pe(!0)}get category(){return"physical"}build(t){let n;if(t.define("STANDARD"),t.requires.lights=!0,t.extensions.derivatives=!0,t.extensions.shaderTextureLOD=!0,t.isShader("vertex")){let e=this.position?this.position.analyzeAndFlow(t,"v3",{cache:"position"}):void 0;t.mergeUniform({frameIndex:ot.frameIndex}),t.mergeUniform({resolution:ot.resolution}),t.mergeUniform({previousModelViewMatrix:this.previousModelViewMatrix}),t.mergeUniform({previousProjectionMatrix:this.previouseProjectionMatrix}),t.mergeUniform(Jn.merge([Q.fog,Q.lights])),t.mergeUniform(Un),Q.LTC_1&&(t.uniforms.ltc_1={value:void 0},t.uniforms.ltc_2={value:void 0}),t.addParsCode(["varying vec3 vViewPosition;","varying vec3 vWPosition;","#include <fog_pars_vertex>","#include <skinning_pars_vertex>","#include <normal_pars_vertex>","#include <morphtarget_pars_vertex>","#include <shadowmap_pars_vertex>","#include <clipping_planes_pars_vertex>"].join(`
`));let i=["#include <beginnormal_vertex>","#include <morphnormal_vertex>",`
				#include <skinbase_vertex>
				#include <skinnormal_vertex>
				#if !defined( USE_LAYER_DISPLACE )
					#include <defaultnormal_vertex>
				#endif

				vec3 displaced_position = position;
				vec3 displaced_normal = objectNormal;

				#if defined( USE_LAYER_DISPLACE )
					vec3 transformed;
					vec3 transformedNormal;
				#endif
				`,"#include <normal_vertex>",`
				#if !defined( USE_LAYER_DISPLACE )
					#include <begin_vertex>
				#endif /* !USE_LAYER_DISPLACE */
				`];e&&i.push(e.code,e.result?"displaced_position = "+e.result+";":""),i.push("transformed = displaced_position;","#include <morphtarget_vertex>","#include <skinning_vertex>","transformedNormal = normalMatrix * displaced_normal;","#ifndef FLAT_SHADED","    vNormal = transformedNormal;","#endif"),i.push("#include <project_vertex>","#include <fog_vertex>","#include <clipping_planes_vertex>","	vViewPosition = - mvPosition.xyz;","#include <worldpos_vertex>","#include <shadowmap_vertex>"),i.push("vWPosition = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;"),n=i.join(`
`)}else{t.mergeUniform({penumbraSize:ot.penumbraSize}),t.mergeUniform({frameIndex:ot.frameIndex}),t.mergeUniform({aoMap:ot.aoRenderTarget}),t.mergeUniform({aoEnabled:ot.aoEnabled}),t.mergeUniform({dfgLUT:{value:null}});let e={gamma:!0};this.color===void 0&&(this.color=new Yt(Ke)),this.color.analyze(t,{slot:"color",context:e}),this.roughness.analyze(t),this.metalness.analyze(t);let i=this.occlusion.flow(t,"b",{slot:"occlusion"});this.shadingAlpha.analyze(t),this.shadingBlend.analyze(t),this.afterColor&&this.afterColor.analyze(t,{slot:"afterColor"}),this.alpha&&this.alpha.analyze(t),this.reflectivity&&this.reflectivity.analyze(t);let a=this.color.flow(t,"c",{slot:"color",context:e}),r=this.roughness.flow(t,"f"),o=this.metalness.flow(t,"f"),l=this.shadingAlpha.flow(t,"f"),c=this.shadingBlend.flow(t,"i"),u=this.afterColor?this.afterColor.flow(t,"c",{slot:"afterColor"}):void 0,s=this.alpha?this.alpha.flow(t,"f"):void 0,h=this.alphaOverride?this.alphaOverride.flow(t,"f"):void 0,S=this.reflectivity?this.reflectivity.flow(t,"f"):void 0;t.requires.transparent=s!==void 0,t.addParsCode(["varying vec3 vViewPosition;","varying vec3 vWPosition;",`uniform float penumbraSize[${Zn}];`,"uniform sampler2D aoMap;","uniform bool aoEnabled;","#include <normal_pars_fragment>","#include <dithering_pars_fragment>",gi,"#include <bsdfs>","#include <lights_pars_begin>","#include <lights_physical_pars_fragment>","#include <shadowmap_pars_fragment>"].join(`
`));let g=["#include <clipping_planes_fragment>","	#include <normal_fragment_begin>",`
				
				vec3 viewdx = dFdx(vViewPosition);
				vec3 viewdy = dFdy(vViewPosition);
				vec3 faceNormal = normalize(cross(viewdx,viewdy));
				if (dot(normal, faceNormal) < 0.0) {
					normal *= -1.0;
				}
				`,"	PhysicalMaterial material;","	material.diffuseColor = vec3( 1.0 );"];if(this.bumpMap){t.include(Yn.dHdxy),t.include(Yn.perturbNormalArb);let d=this.bumpMap.texture.flow(t,"t"),w=this.bumpMap.flow(t,"v3"),f=this.bumpMapIntensity?this.bumpMapIntensity.flow(t,"f").result:"1.0",_="";_=this.bumpMap.projection.value===4?`
					vec3 bumpNormal = vec3(0.0);
					{
						vec2 uv0 = g${this.bumpMap.uuid.toString().replace(/-/g,"")}_writeUvs0;
						vec2 uv1 = g${this.bumpMap.uuid.toString().replace(/-/g,"")}_writeUvs1;
						vec2 uv2 = g${this.bumpMap.uuid.toString().replace(/-/g,"")}_writeUvs2;
						vec3 weights = g${this.bumpMap.uuid.toString().replace(/-/g,"")}_triplanarWeights;

						vec2 grad0 = dHdxy(${d.result}, uv0, ${f});
						vec3 n0 = perturbNormalArb(-vViewPosition, normal, grad0, faceDirection);

						vec2 grad1 = dHdxy(${d.result}, uv1, ${f});
						vec3 n1 = perturbNormalArb(-vViewPosition, normal, grad1, faceDirection);

						vec2 grad2 = dHdxy(${d.result}, uv2, ${f});
						vec3 n2 = perturbNormalArb(-vViewPosition, normal, grad2, faceDirection);
						
						bumpNormal = n0 * weights.z + n1 * weights.x + n2 * weights.y;
						bumpNormal = normalize(bumpNormal);
					}

					normal = bumpNormal;
					`:`
					vec2 bumpMapCachedUv = g${this.bumpMap.uuid.toString().replace(/-/g,"")}_writeUvs;
					vec2 grad = dHdxy(${d.result}, bumpMapCachedUv, ${f});
					normal = perturbNormalArb( - vViewPosition, normal, grad, faceDirection );
					`,g.push(`// Call the Texture Layer's function once here so that it writes out its procedural UV coordinates
					${w.result};
					${_}
					`)}g.push(a.code,"	vec3 diffuseColor = "+a.result+";","	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );",o.code,"	float metalnessFactor = clamp( "+o.result+", 0.0, 1.0 );");for(let d of["metalnessMap","normalMap"]){let w=this[d];if(!w)continue;t.requires.uv[w.uvChannel]=!0;let f=w.uvChannel>0?"vUv"+w.uvChannel:"vUv",_=w.mat.build(t,"mat3"),U=w.graphSample?.(t,"mapUv")??"texture("+w.texture.generate(t,"t")+", mapUv)";if(g.push("{",`vec2 mapUv = (${_} * vec3(${f} * 2.0 - 1.0, 1.0) / 2.0 + 0.5).xy;`,"vec4 texel = "+U+";"),d==="metalnessMap"){let D=this.metalnessMapChannel,L=Hr.is(D)&&D!=="luminance"?"texel."+D:"luminance(texel.rgb)";g.push("metalnessFactor = clamp("+o.result+" * "+L+", 0.0, 1.0);")}else{let D=this.normalScale?.flow(t,"f");g.push(D?.code??"",`
						vec3 tn = texel.xyz * 2.0 - 1.0;
						tn.xy *= ${D?.result??"1.0"};
						vec3 dp1 = dFdx(-vViewPosition), dp2 = dFdy(-vViewPosition);
						vec2 du1 = dFdx(mapUv), du2 = dFdy(mapUv);
						float orientation = sign(du1.x * du2.y - du1.y * du2.x);
						vec3 du = dp1 * du2.y - dp2 * du1.y;
						vec3 dv = dp2 * du1.x - dp1 * du2.x;
						vec3 tangent = du - normal * dot(normal, du);
						float len2 = dot(tangent, tangent);
						if (orientation != 0.0 && len2 > 0.0) {
							vec3 t = tangent * inversesqrt(len2) * orientation;
							vec3 b = cross(normal, t);
							float handedness = sign(dot(b, dv) * orientation);
							if (handedness != 0.0) {
								vec3 tilt = t * tn.x + b * (tn.y * handedness);
								#ifdef FLIP_SIDED
									tilt = -tilt;
								#elif defined(DOUBLE_SIDED)
									tilt *= faceDirection;
								#endif
								normal = normalize(normal * tn.z + tilt);
							}
						}
					`)}g.push("}")}if(this.roughnessMap?.graphSample)g.push(r.code,"float roughnessFactor = "+this.roughnessMap.graphSample(t,"vUv")+".r * "+r.result+";");else if(this.roughnessMap){let d=this.roughnessMap.texture.flow(t,"t"),w=this.roughnessMap.flow(t,"v3"),f=Hr.is(this.roughnessMapChannel)?this.roughnessMapChannel:"luminance",_=D=>f==="luminance"?`luminance(${D}.rgb)`:`${D}.${f}`,U="";U=this.roughnessMap.projection.value===4?`
					float roughnessChange = 1.0;
					{
						vec2 uv0 = g${this.roughnessMap.uuid.toString().replace(/-/g,"")}_writeUvs0;
						vec2 uv1 = g${this.roughnessMap.uuid.toString().replace(/-/g,"")}_writeUvs1;
						vec2 uv2 = g${this.roughnessMap.uuid.toString().replace(/-/g,"")}_writeUvs2;
						vec3 weights = g${this.roughnessMap.uuid.toString().replace(/-/g,"")}_triplanarWeights;

						float r0 = ${_(`texture(${d.result}, uv0)`)} * roughnessScale;
						float r1 = ${_(`texture(${d.result}, uv1)`)} * roughnessScale;
						float r2 = ${_(`texture(${d.result}, uv2)`)} * roughnessScale;

						roughnessChange = (r0 * weights.z + r1 * weights.x + r2 * weights.y);
					}
					float roughnessFactor = roughnessChange * ${r.result};
					`:`
					vec2 roughnessMapCachedUv = g${this.roughnessMap.uuid.toString().replace(/-/g,"")}_writeUvs;

					vec4 vals = texture(${d.result},  roughnessMapCachedUv);
					float roughnessFactor = ${_("vals")} * ${r.result};
					`,g.push(`// Call the Texture Layer's function once here so that it writes out its procedural UV coordinates
					${w.result};

					const float roughnessScale = 1.0;

					${U}
				`)}else g.push(r.code,"	float roughnessFactor = "+r.result+";");if(s&&g.push(s.code,"#ifdef ALPHATEST","	if ( "+s.result+" <= ALPHATEST ) discard;","#endif"),g.push("vec3 dxy = max( abs( dFdx( normal ) ), abs( dFdy( normal ) ) );","float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );"),g.push("material.diffuseColor = diffuseColor;","material.diffuseContribution = diffuseColor * ( 1.0 - metalnessFactor );","material.metalness = metalnessFactor;","material.specularF90 = 1.0;","material.roughness = max( roughnessFactor, 0.0525 );","material.roughness += geometryRoughness;","material.roughness = min( material.roughness, 1.0 );","material.roughness = clamp( roughnessFactor, 0.04, 1.0 );"),S?g.push(S.code,"material.specularColor = vec3( 0.16 * pow2( "+S.result+" ) );","material.specularColorBlended = mix( material.specularColor, diffuseColor, metalnessFactor );"):g.push("material.specularColor = vec3( 0.04 );","material.specularColorBlended = mix( material.specularColor, diffuseColor, metalnessFactor );"),this.ior){let d=`max(${this.ior.build(t,"f")}, 0.0)`,w=this.specularTint?.build(t,"c")??"vec3(1.0)",f=this.specularIntensity?.build(t,"f")??"1.0";g.push(`material.specularColor = min(vec3(pow2((${d}-1.0)/(${d}+1.0))) * ${w}, vec3(1.0)) * ${f};
					if (${d} < 1.0) {
						float cosI = clamp(abs(isOrthographic ? normal.z : dot(normal, normalize(vViewPosition))), 0.0, 1.0);
						float cosT = sqrt(max(0.0, 1.0 - (1.0 - cosI*cosI) / max(pow2(${d}), 1e-10)));
						float grazing = pow(1.0 - cosI, 5.0);
						float correction = clamp((pow(1.0 - cosT, 5.0) - grazing) / max(1.0 - grazing, 1e-7), 0.0, 1.0);
						material.specularColor = mix(material.specularColor, vec3(${f}), correction);
					}
					material.specularF90 = mix(${f}, 1.0, metalnessFactor);
					material.specularColorBlended = mix(material.specularColor, diffuseColor, metalnessFactor);`)}if(g.push("#include <lights_fragment_begin>"),g.push("#include <lights_fragment_end>"),g.push("vec3 ao = aoEnabled && "+i.result+" ? tex2D(aoMap, gl_FragCoord.xy / resolution).rgb : vec3(1.0);","vec3 outgoingLight = ((reflectedLight.directDiffuse + reflectedLight.indirectDiffuse)) + reflectedLight.directSpecular + reflectedLight.indirectSpecular;"),this.optics){let d=this.optics;t.define("NUM_SAMPLES",6),t.define("BLUR_SLOD",Math.pow(2,ot.transmissionLod.value)),t.requires.modelMatrix=!0,t.requires.projectionMatrix=!0;let w=t.include(Na.Nodes.getIBLVolumeRefraction),f=d.estimatedThickness.build(t,"f"),_=d.attenuationDistance.build(t,"f"),U=d.ior.build(t,"f"),D=d.dispersionScale.build(t,"f"),L=d.dispersionAbbeNumber.build(t,"f"),E=d.thinWalled.build(t,"b"),O=Z=>`${w}(inverseTransformDirection(normal, viewMatrix), toEye, clamp(roughnessFactor,0.0,1.0), vWPosition, modelMatrix, viewMatrix, projectionMatrix, ${Z}, ${f}, ${ot.transmissionSize.build(t,"v2")}, ${ot.transmissionRenderTarget.getTexture(t,"t")}, ${ot.transmissionRenderTargetDepth.getTexture(t,"t")}, vec2(1.0))`;g.push(`
					vec3 toEye = isOrthographic ? vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(cameraPosition - vWPosition);
					vec3 transmitted = ${O(U)};
					if (${D} > 0.0 && !${E} && ${U} != 1.0) {
						float spread = (${U} - 1.0) * clamp(${D}, 0.0, 1.0) / clamp(${L}, 9.0, 91.0);
						transmitted.r = ${O(`max(1e-5, ${U} + spread * (${Dc}))`)}.r;
						transmitted.b = ${O(`max(1e-5, ${U} + spread * ${Lc})`)}.b;
					}
					if (!${E} && ${_} > 0.0) transmitted *= pow(max(${d.attenuationColor.build(t,"c")},vec3(0.0001)),vec3(${f}/${_}));
					vec3 fresnel = mix(material.specularColor, vec3(1.0), pow(1.0-clamp(abs(dot(normal,normalize(vViewPosition))),0.0,1.0),5.0));
					outgoingLight = mix(outgoingLight, transmitted * diffuseColor * (1.0-fresnel) + reflectedLight.directSpecular + reflectedLight.indirectSpecular, clamp(${d.transmission.build(t,"f")},0.0,1.0) * (1.0-metalnessFactor));`)}let T="1.0";this.mask&&(this.mask.analyze(t),T=`luminance(${this.mask.flow(t,"v3").result})`),g.push(`
				if (outgoingLight != diffuseColor) {
					float lightAccu = clamp( length( reflectedLight.directSpecular + reflectedLight.indirectSpecular ), 0.0, 1.0 );
					accumAlpha += ( 1.0 - accumAlpha ) * ${l.result} * ${T} * lightAccu;
					outgoingLight = spe_blend( diffuseColor, outgoingLight, ${l.result} * ${T}, ${c.result} );
					
					outgoingLight *= ao;
				}
				`),u&&g.push(u.code,`outgoingLight = spe_blend(outgoingLight, ${u.result}, 1.0, SPE_BLENDING_NORMAL);`),s?g.push(`gl_FragColor = vec4( outgoingLight, accumAlpha * ${s.result} );`):g.push("gl_FragColor = vec4( outgoingLight, 1.0 );"),h&&g.push("speAlphaBeforeOpacity = gl_FragColor.a;",`gl_FragColor.a *= ${h.result};`),g.push("#include <colorspace_fragment>",_i,"#include <dithering_fragment>"),n=g.join(`
`)}return n}},Bs=class extends ue{constructor(){super("basic"),this.nodeType="Basic",this.color=new Yt(Ke),this.shadingAlpha=new X(1),this.shadingBlend=new kt(0),this.previousModelViewMatrix=new sn,this.previouseProjectionMatrix=new sn}get category(){return"phong"}generate(t){let n;if(t.isShader("vertex")){let e=this.position?this.position.analyzeAndFlow(t,"v3",{cache:"position"}):void 0;t.mergeUniform({frameIndex:ot.frameIndex}),t.mergeUniform({resolution:ot.resolution}),t.mergeUniform({previousModelViewMatrix:this.previousModelViewMatrix}),t.mergeUniform({previousProjectionMatrix:this.previouseProjectionMatrix}),t.mergeUniform(Jn.merge([Q.fog])),t.mergeUniform(Un),t.addParsCode(["varying vec3 vViewPosition;","varying vec3 vWPosition;","#include <fog_pars_vertex>","#include <skinning_pars_vertex>","#include <normal_pars_vertex>","#include <morphtarget_pars_vertex>"].join(`
`));let i=["#include <beginnormal_vertex>","#include <morphnormal_vertex>",`
				#include <skinbase_vertex>
				#include <skinnormal_vertex>
				#if !defined( USE_LAYER_DISPLACE )
					#include <defaultnormal_vertex>
				#endif

				vec3 displaced_position = position;
				vec3 displaced_normal = normal;

				#if defined( USE_LAYER_DISPLACE )
					vec3 transformed;
					vec3 transformedNormal;
				#endif
				`,"#include <normal_vertex>",`
				#if !defined( USE_LAYER_DISPLACE )
					#include <begin_vertex>
				#endif /* !USE_LAYER_DISPLACE */
				`];e&&i.push(e.code,e.result?"displaced_position = "+e.result+";":""),i.push("transformed = displaced_position;","#include <morphtarget_vertex>","#include <skinning_vertex>","transformedNormal = normalMatrix * displaced_normal;","#ifndef FLAT_SHADED","	vNormal = transformedNormal;","#endif"),i.push("#include <project_vertex>","#include <fog_vertex>","#include <clipping_planes_vertex>","	vViewPosition = - mvPosition.xyz;","#include <worldpos_vertex>"),i.push("vWPosition = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;"),n=i.join(`
`)}else{this.color===void 0&&(this.color=new Yt(Ke)),this.color.analyze(t,{slot:"color"}),this.alpha&&this.alpha.analyze(t),this.afterColor&&this.afterColor.analyze(t,{slot:"afterColor"});let e=this.color.flow(t,"c",{slot:"color"}),i=this.alpha?this.alpha.flow(t,"f"):void 0,a=this.alphaOverride?this.alphaOverride.flow(t,"f"):void 0,r=this.afterColor?this.afterColor.flow(t,"c",{slot:"afterColor"}):void 0;t.requires.transparent=i!==void 0,t.addParsCode(["varying vec3 vWPosition;",gi,"#include <dithering_pars_fragment>","varying vec3 vViewPosition;","#include <normal_pars_fragment>"].join(`
`));let o=["#include <normal_fragment_begin>",e.code];i&&o.push(i.code,"#ifdef ALPHATEST"," if ( "+i.result+" <= ALPHATEST ) discard;","#endif"),r?o.push(r.code,`vec3 outgoingLight = ${e.result};`,`vec3 finalColor = spe_blend(outgoingLight, ${r.result}, 1.0, SPE_BLENDING_NORMAL);`):o.push(`vec3 finalColor = ${e.result};`);let l="1.0";this.mask&&(this.mask.analyze(t),l=`luminance(${this.mask.flow(t,"v3").result})`),i?o.push(`gl_FragColor = vec4( finalColor, accumAlpha * ${i.result} * ${l} );`):o.push("gl_FragColor = vec4("+e.result+", 1.0 );"),a&&o.push("speAlphaBeforeOpacity = gl_FragColor.a;",`gl_FragColor.a *= ${a.result};`),o.push(_i,"#include <dithering_fragment>"),n=o.join(`
`)}return n}},Qd=class extends ue{constructor(){super("lambert"),this.nodeType="Lambert",this.color=new Yt(Ke),this.emissive=new Yt(0),this.emissiveIntensity=new X(1),this.previousModelViewMatrix=new sn,this.previouseProjectionMatrix=new sn,this.shadingAlpha=new X(1),this.shadingBlend=new kt(0),this.occlusion=new Pe(!0)}get category(){return"lambert"}build(t){let n;if(t.define("LAMBERT"),t.requires.lights=!0,t.extensions.derivatives=!0,t.isShader("vertex")){let e=this.position?this.position.analyzeAndFlow(t,"v3",{cache:"position"}):void 0;t.mergeUniform({frameIndex:ot.frameIndex}),t.mergeUniform({resolution:ot.resolution}),t.mergeUniform({previousModelViewMatrix:this.previousModelViewMatrix}),t.mergeUniform({previousProjectionMatrix:this.previouseProjectionMatrix}),t.mergeUniform(Jn.merge([Q.fog,Q.lights])),t.mergeUniform(Un),t.addParsCode(["varying vec3 vViewPosition;","varying vec3 vWPosition;","varying vec3 vLightFront;","varying vec3 vIndirectFront;","#ifndef DOUBLE_SIDED","   #define DOUBLE_SIDED","#endif","#ifdef DOUBLE_SIDED","	varying vec3 vLightBack;","	varying vec3 vIndirectBack;","#endif","#include <bsdfs>","#include <lights_pars_begin>","#include <color_pars_vertex>","#include <fog_pars_vertex>","#include <skinning_pars_vertex>","#include <normal_pars_vertex>","#include <morphtarget_pars_vertex>","#include <shadowmap_pars_vertex>","#include <clipping_planes_pars_vertex>"].join(`
`));let i=["#include <beginnormal_vertex>","#include <morphnormal_vertex>",`
				#include <skinbase_vertex>
				#include <skinnormal_vertex>
				#ifndef USE_LAYER_DISPLACE
					#include <defaultnormal_vertex>
				#endif

				vec3 displaced_position = position;
				vec3 displaced_normal = objectNormal;

				#ifdef USE_LAYER_DISPLACE
					vec3 transformed;
					vec3 transformedNormal;
				#endif
				`,"#include <normal_vertex>",`
				#ifndef USE_LAYER_DISPLACE
					#include <begin_vertex>
				#endif
				`];e&&i.push(e.code,e.result?"displaced_position = "+e.result+";":""),i.push("transformed = displaced_position;","#include <morphtarget_vertex>","#include <skinning_vertex>","transformedNormal = normalMatrix * displaced_normal;","#ifndef FLAT_SHADED","    vNormal = transformedNormal;","#endif"),i.push("	#include <project_vertex>","	#include <clipping_planes_vertex>","	vViewPosition = - mvPosition.xyz;","	#include <worldpos_vertex>",`
					vec3 diffuse = vec3( 1.0 );
					
					
					struct GeometricContext { vec3 position; vec3 normal; vec3 viewDir; };
					GeometricContext geometry;
					geometry.position = mvPosition.xyz;
					geometry.normal = normalize( transformedNormal );
					geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( -mvPosition.xyz );
				`),i.push(`
					GeometricContext backGeometry;
					backGeometry.position = geometry.position;
					backGeometry.normal = -geometry.normal;
					backGeometry.viewDir = geometry.viewDir;
					vLightFront = vec3( 0.0 );
					vIndirectFront = vec3( 0.0 );
					#ifdef DOUBLE_SIDED
						vLightBack = vec3( 0.0 );
						vIndirectBack = vec3( 0.0 );
					#endif
					IncidentLight directLight;
					float dotNL;
					vec3 directLightColor_Diffuse;
					vIndirectFront += getAmbientLightIrradiance( ambientLightColor );
					#if defined( USE_LIGHT_PROBES )
						vIndirectFront += getLightProbeIrradiance( lightProbe, geometry.normal );
					#endif
					#ifdef DOUBLE_SIDED
						vIndirectBack += getAmbientLightIrradiance( ambientLightColor );
						#if defined( USE_LIGHT_PROBES )
							vIndirectBack += getLightProbeIrradiance( lightProbe, backGeometry.normal );
						#endif
					#endif
					#if NUM_POINT_LIGHTS > 0
						#pragma unroll_loop_start
						for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
							getPointLightInfo( pointLights[ i ], geometry.position, directLight );
							dotNL = dot( geometry.normal, directLight.direction );
							directLightColor_Diffuse = directLight.color;
							vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
							#ifdef DOUBLE_SIDED
								vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
							#endif
						}
						#pragma unroll_loop_end
					#endif
					#if NUM_SPOT_LIGHTS > 0
						#pragma unroll_loop_start
						for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
							getSpotLightInfo( spotLights[ i ], geometry.position, directLight );
							dotNL = dot( geometry.normal, directLight.direction );
							directLightColor_Diffuse = directLight.color;
							vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
							#ifdef DOUBLE_SIDED
								vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
							#endif
						}
						#pragma unroll_loop_end
					#endif
					#if NUM_DIR_LIGHTS > 0
						#pragma unroll_loop_start
						for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
							getDirectionalLightInfo( directionalLights[ i ], directLight );
							dotNL = dot( geometry.normal, directLight.direction );
							directLightColor_Diffuse = directLight.color;
							vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
							#ifdef DOUBLE_SIDED
								vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
							#endif
						}
						#pragma unroll_loop_end
					#endif
					#if NUM_HEMI_LIGHTS > 0
						#pragma unroll_loop_start
						for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
							vIndirectFront += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
							#ifdef DOUBLE_SIDED
								vIndirectBack += getHemisphereLightIrradiance( hemisphereLights[ i ], backGeometry.normal );
							#endif
						}
						#pragma unroll_loop_end
					#endif
				`,"	#include <shadowmap_vertex>","	#include <fog_vertex>"),i.push("vWPosition = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;"),n=i.join(`
`)}else{t.mergeUniform({penumbraSize:ot.penumbraSize}),t.mergeUniform({frameIndex:ot.frameIndex}),t.mergeUniform({aoMap:ot.aoRenderTarget}),t.mergeUniform({aoEnabled:ot.aoEnabled}),this.color===void 0&&(this.color=new Yt(Ke)),this.color.analyze(t,{slot:"color"}),this.shadingAlpha.analyze(t),this.shadingBlend.analyze(t),this.afterColor&&this.afterColor.analyze(t,{slot:"afterColor"}),this.alpha&&this.alpha.analyze(t);let e=this.color.flow(t,"c",{slot:"color"}),i=this.emissive.flow(t,"c",{slot:"emissive"}),a=this.emissiveIntensity.flow(t,"f",{slot:"emissive"}),r=this.occlusion.flow(t,"b",{slot:"occlusion"}),o=this.shadingAlpha.flow(t,"f"),l=this.shadingBlend.flow(t,"i"),c=this.afterColor?this.afterColor.flow(t,"c",{slot:"afterColor"}):void 0,u=this.alpha?this.alpha.flow(t,"f"):void 0,s=this.alphaOverride?this.alphaOverride.flow(t,"f"):void 0;t.requires.transparent=u!==void 0,t.addParsCode([`uniform float penumbraSize[${Zn}];`,"uniform sampler2D aoMap;","uniform bool aoEnabled;","varying vec3 vViewPosition;","varying vec3 vWPosition;","varying vec3 vLightFront;","varying vec3 vIndirectFront;","#ifndef DOUBLE_SIDED","   #define DOUBLE_SIDED","#endif","#include <normal_pars_fragment>","#ifdef DOUBLE_SIDED","	varying vec3 vLightBack;","	varying vec3 vIndirectBack;","#endif","#include <bsdfs>","#include <lights_pars_begin>",gi,"#include <shadowmap_pars_fragment>","#include <shadowmask_pars_fragment>","#include <clipping_planes_pars_fragment>","#include <dithering_pars_fragment>"].join(`
`));let h=["#include <normal_fragment_begin>",`
				
				vec3 viewdx = dFdx(vViewPosition);
				vec3 viewdy = dFdy(vViewPosition);
				vec3 faceNormal = normalize(cross(viewdx, viewdy));
				bool isFrontFacing = (dot(normal, faceNormal) >= 0.0);
				`,"#include <clipping_planes_fragment>"];h.push(e.code,"vec3 diffuseColor = "+e.result+";","ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );"),u&&h.push(u.code,"#ifdef ALPHATEST","if ( "+u.result+" <= ALPHATEST ) discard;","#endif"),h.push("#ifdef DOUBLE_SIDED","	reflectedLight.indirectDiffuse += ( isFrontFacing ) ? vIndirectFront : vIndirectBack;","#else","	reflectedLight.indirectDiffuse += vIndirectFront;","#endif","#ifdef USE_LIGHTMAP","	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );","	reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity;","#endif","reflectedLight.indirectDiffuse *= BRDF_Lambert( diffuseColor.rgb );","#ifdef DOUBLE_SIDED","	reflectedLight.directDiffuse = ( isFrontFacing ) ? vLightFront : vLightBack;","#else","	reflectedLight.directDiffuse = vLightFront;","#endif","reflectedLight.directDiffuse *= BRDF_Lambert( diffuseColor.rgb ) * getShadowMask();"),i&&h.push(i.code,"reflectedLight.directDiffuse += "+i.result+" * "+a.result+";"),h.push("vec3 ao = aoEnabled && "+r.result+" ? tex2D(aoMap, gl_FragCoord.xy / resolution).rgb : vec3(1.0);","vec3 outgoingLight = (reflectedLight.directDiffuse + reflectedLight.indirectDiffuse) ;");let S="1.0";this.mask&&(this.mask.analyze(t),S=`luminance(${this.mask.flow(t,"v3").result})`),h.push(`
				if (outgoingLight != diffuseColor) {
					float lightAccu = clamp( length( reflectedLight.directSpecular + reflectedLight.indirectSpecular ), 0.0, 1.0 );
					accumAlpha += ( 1.0 - accumAlpha ) * ${o.result} * ${S} * lightAccu;
					outgoingLight = spe_blend( diffuseColor, outgoingLight, ${o.result} * ${S}, ${l.result} );

					outgoingLight *= ao;
				}
				`),c&&h.push(c.code,`outgoingLight = spe_blend(outgoingLight, ${c.result}, 1.0, SPE_BLENDING_NORMAL);`),u?h.push(`gl_FragColor = vec4( outgoingLight, accumAlpha * ${u.result} );`):h.push("gl_FragColor = vec4( outgoingLight, 1.0 );"),s&&h.push("speAlphaBeforeOpacity = gl_FragColor.a;",`gl_FragColor.a *= ${s.result};`),h.push("#include <colorspace_fragment>",_i,"#include <dithering_fragment>"),n=h.join(`
`)}return n}},tf=class extends ue{constructor(){super("toon"),this.nodeType="Toon",this.color=new Yt(Ke),this.specular=new Yt(1118481),this.shininess=new X(30),this.previousModelViewMatrix=new sn,this.previouseProjectionMatrix=new sn,this.shadingAlpha=new X(1),this.shadingBlend=new kt(0)}get category(){return"toon"}build(t){let n;if(t.define("TOON"),t.requires.lights=!0,t.extensions.derivatives=!0,t.isShader("vertex")){let e=this.position?this.position.analyzeAndFlow(t,"v3",{cache:"position"}):void 0;t.mergeUniform({frameIndex:ot.frameIndex}),t.mergeUniform({resolution:ot.resolution}),t.mergeUniform({previousModelViewMatrix:this.previousModelViewMatrix}),t.mergeUniform({previousProjectionMatrix:this.previouseProjectionMatrix}),t.mergeUniform(Jn.merge([Q.fog,Q.lights])),t.mergeUniform(Un),t.addParsCode(["varying vec3 vViewPosition;","varying vec3 vWPosition;","#include <fog_pars_vertex>","#include <skinning_pars_vertex>","#include <normal_pars_vertex>","#include <morphtarget_pars_vertex>","#include <shadowmap_pars_vertex>","#include <clipping_planes_pars_vertex>"].join(`
`));let i=["#include <beginnormal_vertex>","#include <morphnormal_vertex>",`
				#include <skinbase_vertex>
				#include <skinnormal_vertex>
				#ifndef USE_LAYER_DISPLACE
					#include <defaultnormal_vertex>
				#endif

				vec3 displaced_position = position;
				vec3 displaced_normal = objectNormal;

				#ifdef USE_LAYER_DISPLACE
					vec3 transformed;
					vec3 transformedNormal;
				#endif
				`,"#include <normal_vertex>",`
				#ifndef USE_LAYER_DISPLACE
					#include <begin_vertex>
				#endif
				`];e&&i.push(e.code,e.result?"displaced_position = "+e.result+";":""),i.push("transformed = displaced_position;","#include <morphtarget_vertex>","#include <skinning_vertex>","transformedNormal = normalMatrix * displaced_normal;","#ifndef FLAT_SHADED","    vNormal = transformedNormal;","#endif"),i.push("	#include <project_vertex>","	#include <fog_vertex>","	#include <clipping_planes_vertex>","	vViewPosition = - mvPosition.xyz;","	#include <worldpos_vertex>","	#include <shadowmap_vertex>","	#include <fog_vertex>"),i.push("vWPosition = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;"),n=i.join(`
`)}else{t.mergeUniform({penumbraSize:ot.penumbraSize}),t.mergeUniform({frameIndex:ot.frameIndex}),t.mergeUniform({aoMap:ot.aoRenderTarget}),t.mergeUniform({aoEnabled:ot.aoEnabled}),this.color===void 0&&(this.color=new Yt(Ke)),this.color.analyze(t,{slot:"color"}),this.specular.analyze(t),this.shininess.analyze(t),this.shadingAlpha.analyze(t),this.shadingBlend.analyze(t),this.afterColor&&this.afterColor.analyze(t,{slot:"afterColor"}),this.alpha&&this.alpha.analyze(t);let e=this.color.flow(t,"c",{slot:"color"}),i=this.specular.flow(t,"c"),a=this.shininess.flow(t,"f"),r=this.shadingAlpha.flow(t,"f"),o=this.shadingBlend.flow(t,"i"),l=this.afterColor?this.afterColor.flow(t,"c",{slot:"afterColor"}):void 0,c=this.alpha?this.alpha.flow(t,"f"):void 0,u=this.alphaOverride?this.alphaOverride.flow(t,"f"):void 0;t.requires.transparent=c!==void 0,t.addParsCode([`uniform float penumbraSize[${Zn}];`,"uniform sampler2D aoMap;","uniform bool aoEnabled;","varying vec3 vWPosition;","#include <normal_pars_fragment>","#include <gradientmap_pars_fragment>",gi,"#include <bsdfs>","#include <lights_pars_begin>","#include <dithering_pars_fragment>",`
					varying vec3 vViewPosition;
					struct ToonMaterial {
						vec3	diffuseColor;
						vec3	specularColor;
						float	specularShininess;
						float	specularStrength;
					};
					
					
					
					void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
						vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;

						reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
						reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
					}
					void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
						reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
					}
					#define RE_Direct				RE_Direct_Toon
					#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
					#define Material_LightProbeLOD( material )	(0)
					`,"#include <shadowmap_pars_fragment>","#include <bumpmap_pars_fragment>","#include <normalmap_pars_fragment>"].join(`
`));let s=["#include <normal_fragment_begin>",`
				
				vec3 viewdx = dFdx(vViewPosition);
				vec3 viewdy = dFdy(vViewPosition);
				vec3 faceNormal = normalize(cross(viewdx,viewdy));
				if (dot(normal, faceNormal) < 0.0) {
					normal *= -1.0;
				}
				`,"	ToonMaterial material;"];if(this.bumpMap){t.include(Yn.dHdxy),t.include(Yn.perturbNormalArb);let S=this.bumpMap.texture.flow(t,"t"),g=this.bumpMap.flow(t,"v3"),T=this.bumpMapIntensity?this.bumpMapIntensity.flow(t,"f").result:"1.0",d="";d=this.bumpMap.projection.value===4?`
					vec3 bumpNormal = vec3(0.0);
					{
						vec2 uv0 = g${this.bumpMap.uuid.toString().replace(/-/g,"")}_writeUvs0;
						vec2 uv1 = g${this.bumpMap.uuid.toString().replace(/-/g,"")}_writeUvs1;
						vec2 uv2 = g${this.bumpMap.uuid.toString().replace(/-/g,"")}_writeUvs2;
						vec3 weights = g${this.bumpMap.uuid.toString().replace(/-/g,"")}_triplanarWeights;

						vec2 grad0 = dHdxy(${S.result}, uv0, ${T});
						vec3 n0 = perturbNormalArb(-vViewPosition, normal, grad0, faceDirection);

						vec2 grad1 = dHdxy(${S.result}, uv1, ${T});
						vec3 n1 = perturbNormalArb(-vViewPosition, normal, grad1, faceDirection);

						vec2 grad2 = dHdxy(${S.result}, uv2, ${T});
						vec3 n2 = perturbNormalArb(-vViewPosition, normal, grad2, faceDirection);
						
						bumpNormal = n0 * weights.z + n1 * weights.x + n2 * weights.y;
						bumpNormal = normalize(bumpNormal);
					}

					normal = bumpNormal;
					`:`
					vec2 bumpMapCachedUv = g${this.bumpMap.uuid.toString().replace(/-/g,"")}_writeUvs;
					vec2 grad = dHdxy(${S.result}, bumpMapCachedUv, ${T});
					normal = perturbNormalArb( - vViewPosition, normal, grad, faceDirection );
					`,s.push(`// Call the Texture Layer's function once here so that it writes out its procedural UV coordinates
					${g.result};
					${d}
					`)}s.push(e.code,"	vec3 diffuseColor = "+e.result+";","	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );",i.code,"	vec3 specular = "+i.result+";",a.code,"	float shininess = max( 0.0001, "+a.result+" );","	float specularStrength = 1.0;"),c&&s.push(c.code,"#ifdef ALPHATEST","if ( "+c.result+" <= ALPHATEST ) discard;","#endif"),s.push("material.diffuseColor = diffuseColor;"),s.push("material.specularColor = specular;","material.specularShininess = shininess;","material.specularStrength = specularStrength;","#include <lights_fragment_begin>","#include <lights_fragment_end>"),s.push("vec3 ao = aoEnabled ? tex2D(aoMap, gl_FragCoord.xy / resolution).rgb : vec3(1.0);","vec3 outgoingLight = ((reflectedLight.directDiffuse + reflectedLight.indirectDiffuse) * ao) + reflectedLight.directSpecular;");let h="1.0";this.mask&&(this.mask.analyze(t),h=`luminance(${this.mask.flow(t,"v3").result})`),s.push(`
				if (outgoingLight != diffuseColor) {
					float lightAccu = clamp( length( reflectedLight.directSpecular + reflectedLight.indirectSpecular ), 0.0, 1.0 );
					accumAlpha += ( 1.0 - accumAlpha ) * ${r.result} * ${h} * lightAccu;
					outgoingLight = spe_blend( diffuseColor, outgoingLight, ${r.result} * ${h}, ${o.result} );
				}
				`),l&&s.push(l.code,`outgoingLight = spe_blend(outgoingLight, ${l.result}, 1.0, SPE_BLENDING_NORMAL);`),c?s.push(`gl_FragColor = vec4( outgoingLight, accumAlpha * ${c.result} );`):s.push("gl_FragColor = vec4( outgoingLight, 1.0 );"),u&&s.push("speAlphaBeforeOpacity = gl_FragColor.a;",`gl_FragColor.a *= ${u.result};`),s.push("#include <colorspace_fragment>",_i,"#include <dithering_fragment>"),n=s.join(`
`)}return n}},ef=class extends ue{constructor(){super("phong"),this.nodeType="Phong",this.color=new Yt(Ke),this.specular=new Yt(1118481),this.shininess=new X(30),this.previousModelViewMatrix=new sn,this.previouseProjectionMatrix=new sn,this.shadingAlpha=new X(1),this.shadingBlend=new kt(0),this.occlusion=new Pe(!0)}get category(){return"phong"}build(t){let n;if(t.define("PHONG"),t.requires.lights=!0,t.extensions.derivatives=!0,t.isShader("vertex")){let e=this.position?this.position.analyzeAndFlow(t,"v3",{cache:"position"}):void 0;t.mergeUniform({frameIndex:ot.frameIndex}),t.mergeUniform({resolution:ot.resolution}),t.mergeUniform({previousModelViewMatrix:this.previousModelViewMatrix}),t.mergeUniform({previousProjectionMatrix:this.previouseProjectionMatrix}),t.mergeUniform(Jn.merge([Q.fog,Q.lights])),t.mergeUniform(Un),t.addParsCode(["varying vec3 vViewPosition;","varying vec3 vWPosition;","#include <fog_pars_vertex>","#include <skinning_pars_vertex>","#include <normal_pars_vertex>","#include <morphtarget_pars_vertex>","#include <shadowmap_pars_vertex>","#include <clipping_planes_pars_vertex>"].join(`
`));let i=["#include <beginnormal_vertex>","#include <morphnormal_vertex>",`
				#include <skinbase_vertex>
				#include <skinnormal_vertex>
				#ifndef USE_LAYER_DISPLACE
					#include <defaultnormal_vertex>
				#endif

				vec3 displaced_position = position;
				vec3 displaced_normal = objectNormal;

				#ifdef USE_LAYER_DISPLACE
					vec3 transformed;
					vec3 transformedNormal;
				#endif
				`,"#include <normal_vertex>",`
				#ifndef USE_LAYER_DISPLACE
					#include <begin_vertex>
				#endif
				`];e&&i.push(e.code,e.result?"displaced_position = "+e.result+";":""),i.push("transformed = displaced_position;","#include <morphtarget_vertex>","#include <skinning_vertex>","transformedNormal = normalMatrix * displaced_normal;","#ifndef FLAT_SHADED","    vNormal = transformedNormal;","#endif"),i.push("	#include <project_vertex>","	#include <clipping_planes_vertex>","	vViewPosition = - mvPosition.xyz;","	#include <worldpos_vertex>","	#include <shadowmap_vertex>","	#include <fog_vertex>"),i.push("vWPosition = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;"),n=i.join(`
`)}else{t.mergeUniform({penumbraSize:ot.penumbraSize}),t.mergeUniform({frameIndex:ot.frameIndex}),t.mergeUniform({aoMap:ot.aoRenderTarget}),t.mergeUniform({aoEnabled:ot.aoEnabled}),this.color===void 0&&(this.color=new Yt(Ke)),this.color.analyze(t,{slot:"color"}),this.specular.analyze(t),this.shininess.analyze(t);let e=this.occlusion.flow(t,"b",{slot:"occlusion"});this.shadingAlpha.analyze(t),this.shadingBlend.analyze(t),this.afterColor&&this.afterColor.analyze(t,{slot:"afterColor"}),this.alpha&&this.alpha.analyze(t);let i=this.color.flow(t,"c",{slot:"color"}),a=this.specular.flow(t,"c"),r=this.shininess.flow(t,"f"),o=this.shadingAlpha.flow(t,"f"),l=this.shadingBlend.flow(t,"i"),c=this.afterColor?this.afterColor.flow(t,"c",{slot:"afterColor"}):void 0,u=this.alpha?this.alpha.flow(t,"f"):void 0,s=this.alphaOverride?this.alphaOverride.flow(t,"f"):void 0;t.requires.transparent=u!==void 0,t.addParsCode(["varying vec3 vWPosition;","uniform vec3 emissive;",`uniform float penumbraSize[${Zn}];`,"uniform sampler2D aoMap;","uniform bool aoEnabled;","#include <normal_pars_fragment>",gi,"#include <bsdfs>","#include <lights_pars_begin>","#include <lights_phong_pars_fragment>","#include <shadowmap_pars_fragment>","#include <dithering_pars_fragment>"].join(`
`));let h=["#include <normal_fragment_begin>",`
				
				vec3 viewdx = dFdx(vViewPosition);
				vec3 viewdy = dFdy(vViewPosition);
				vec3 faceNormal = normalize(cross(viewdx,viewdy));
				if (dot(normal, faceNormal) < 0.0) {
					normal *= -1.0;
				}
				`,"	BlinnPhongMaterial material;"];if(this.bumpMap){t.include(Yn.dHdxy),t.include(Yn.perturbNormalArb);let g=this.bumpMap.texture.flow(t,"t"),T=this.bumpMap.flow(t,"v3"),d=this.bumpMapIntensity?this.bumpMapIntensity.flow(t,"f").result:"1.0",w="";w=this.bumpMap.projection.value===4?`
					vec3 bumpNormal = vec3(0.0);
					{
						vec2 uv0 = g${this.bumpMap.uuid.toString().replace(/-/g,"")}_writeUvs0;
						vec2 uv1 = g${this.bumpMap.uuid.toString().replace(/-/g,"")}_writeUvs1;
						vec2 uv2 = g${this.bumpMap.uuid.toString().replace(/-/g,"")}_writeUvs2;
						vec3 weights = g${this.bumpMap.uuid.toString().replace(/-/g,"")}_triplanarWeights;

						vec2 grad0 = dHdxy(${g.result}, uv0, ${d});
						vec3 n0 = perturbNormalArb(-vViewPosition, normal, grad0, faceDirection);

						vec2 grad1 = dHdxy(${g.result}, uv1, ${d});
						vec3 n1 = perturbNormalArb(-vViewPosition, normal, grad1, faceDirection);

						vec2 grad2 = dHdxy(${g.result}, uv2, ${d});
						vec3 n2 = perturbNormalArb(-vViewPosition, normal, grad2, faceDirection);
						
						bumpNormal = n0 * weights.z + n1 * weights.x + n2 * weights.y;
						bumpNormal = normalize(bumpNormal);
					}

					normal = bumpNormal;
					`:`
					vec2 bumpMapCachedUv = g${this.bumpMap.uuid.toString().replace(/-/g,"")}_writeUvs;
					vec2 grad = dHdxy(${g.result}, bumpMapCachedUv, ${d});
					normal = perturbNormalArb( - vViewPosition, normal, grad, faceDirection );
					`,h.push(`// Call the Texture Layer's function once here so that it writes out its procedural UV coordinates
					${T.result};
					${w}
					`)}h.push(i.code,"	vec3 diffuseColor = "+i.result+";","	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );","	vec3 totalEmissiveRadiance = emissive;",a.code,"	vec3 specular = "+a.result+";",r.code,"	float shininess = max( 0.0001, "+r.result+" );","	float specularStrength = 1.0;"),u&&h.push(u.code,"#ifdef ALPHATEST","if ( "+u.result+" <= ALPHATEST ) discard;","#endif"),h.push("material.diffuseColor = diffuseColor;"),h.push("material.specularColor = specular;","material.specularShininess = shininess;","material.specularStrength = specularStrength;","#include <lights_fragment_begin>","#include <lights_fragment_end>"),h.push("vec3 ao = aoEnabled && "+e.result+" ? tex2D(aoMap, gl_FragCoord.xy / resolution).rgb : vec3(1.0);","vec3 outgoingLight = ((reflectedLight.directDiffuse + reflectedLight.indirectDiffuse)) + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;");let S="1.0";this.mask&&(this.mask.analyze(t),S=`luminance(${this.mask.flow(t,"v3").result})`),h.push(`
				if (outgoingLight != diffuseColor) {
					float lightAccu = clamp( length( reflectedLight.directSpecular + reflectedLight.indirectSpecular ), 0.0, 1.0 );
					accumAlpha += ( 1.0 - accumAlpha ) * ${o.result} * ${S} * lightAccu;
					outgoingLight = spe_blend( diffuseColor, outgoingLight, ${o.result} * ${S}, ${l.result} );
					
					outgoingLight *= ao;
				}
				`),c&&h.push(c.code,`outgoingLight = spe_blend(outgoingLight, ${c.result}, 1.0, SPE_BLENDING_NORMAL);`),u?h.push(`gl_FragColor = vec4( outgoingLight, accumAlpha * ${u.result});`):h.push("gl_FragColor = vec4( outgoingLight, 1.0 );"),s&&h.push("speAlphaBeforeOpacity = gl_FragColor.a;",`gl_FragColor.a *= ${s.result};`),h.push("#include <colorspace_fragment>",_i,"#include <dithering_fragment>"),n=h.join(`
`)}return n}},Vs=new Map;function Se(t,n){Vs.set(t,n)}var go=new Set;function _o(t,n,e){if(n==="isMask"||t.type==="rainbow"&&n==="noiseStrength"&&t.noiseCompiledIn!==void 0&&(t.noiseForced===!0||La(e))!==t.noiseCompiledIn)return!0;let i=Ac[t.type],a=Pc[t.type];if(a!==void 0){let r=t.color;if(a.includes(n)){let o=r[n]?.value?.length;if(o!==void 0&&o!==e.length)return!0}}return i!==void 0&&i.includes(n)}function la(t,n){if(Array.isArray(n)){if(!Array.isArray(t)||t.length!==n.length)return!1;for(let[a,r]of n.entries()){let o=t[a];if(typeof r=="string"||typeof r=="number"&&typeof o=="string")return!0}return!1}let e=typeof t=="string",i=typeof n=="string";return e!==i||e&&i}function Ma(t,n,e){let i=e.uniforms[`f${e.id}_texture`];if(!i)return!1;let a=!1,r=t;if("image"in r){let o=r.image,l=n.image(o),c=i;c.image instanceof ha||c.image.deref(),c.image=l}if("video"in r){let o=r.video,l=n.video(o),c=i;c.image instanceof ha||c.image.deref(),c.image=l}if("wrapping"in r&&(i.wrap=r.wrapping),"minFilter"in r&&(i.minFilter=r.minFilter),"magFilter"in r&&(i.magFilter=r.magFilter),"rotation"in r&&e.uniforms[`f${e.id}_rotation`])return e.uniforms[`f${e.id}_rotation`].value=(pt(r.rotation??0,n)??0)*Vi.DEG2RAD,a;if("repeat"in r||"offset"in r||"rotation"in r){let o="mat",l=e.uniforms[`f${e.id}_${o}`];if(!l)return a;if("repeat"in r){let c=r.repeat;la(e.data.texture.repeat,c)&&(a=!0),l.repeat=ci(c,n).map((u,s)=>typeof c[s]=="string"?1/u:u)}if("offset"in r){let c=r.offset;la(e.data.texture.offset,c)&&(a=!0),l.offset=ci(c,n).map((u,s)=>typeof c[s]=="string"?-u:u)}if("rotation"in r){let c=e.data.texture.rotation,u=r.rotation??0;(c===void 0||la(c,u))&&(a=!0),l.rotation=pt(u,n)??0}l.updateMatrix()}return a}var ci=(t,n)=>{let e=t.map(i=>pt(i,n)??0);return[e[0],e[1]]},hi=class{constructor(t,n,e,i,a){this.id=t,this.uuid=n,this.data=e,this.uniforms={};for(let r in i)this.uniforms[`f${this.id}_${r}`]=i[r];for(let r in e)xo(r,this,e,a)}get type(){return this.data.type}static create(t,n,e,i,a){if(e.type==="light")return Qe.createLightLayer(t,n,e,i);if(e.type==="color")return(function(l,c,u,s){let h=Le(u,s),S=new Yt(h.color??Ke),g=Re(h),T=new zi(S,g.alpha),d=new Vt(T.calpha,"f");return new qt(l,c,u,{color:S,...g},T,g.mode,d,g.isMask,s)})(t,n,e,i);let r=(o=e.type,Vs.get(o));var o;return r?r(t,n,e,i,a):((function(l){go.has(l)||(go.add(l),console.warn(`[spe] Material layer type "${l}" is not available in this runtime build (compiled out) — rendering flat red. Re-export the scene with its full layer set or load the full runtime build.`))})(e.type),(function(l,c,u,s){let h=u,S=Re({alpha:typeof h.alpha=="string"?Number(s.getVariable(h.alpha)??100)/100:h.alpha,mode:h.mode,isMask:h.isMask}),g=new Yt(1,0,0,1),T=new zi(g,S.alpha),d=new Vt(T.calpha,"f");return new qt(l,c,u,{color:g,...S},T,S.mode,d,S.isMask,s)})(t,n,e,i))}updateByOp(t,n,e,i){let a=t,r=!1;if(a.path[0]===void 0){for(let o of Object.keys(a.props))try{let l=this.data[o],c=n[o];if(Array.isArray(l)&&Array.isArray(c)){for(let[u,s]of c.entries()){let h=l[u];if(typeof s=="string"||typeof s=="number"&&typeof h=="string"){r=!0;break}}if(r)break}else if(typeof c=="string"&&typeof l=="number"||typeof c=="number"&&typeof l=="string"||typeof c=="string"&&typeof l=="string"&&c!==l){r=!0;break}}catch(l){console.error(l)}if(a.type===0)return"transmission"in a.props&&this.type==="light"&&this.hasValue("transmission")!==Number(a.props.transmission)>0||"type"in a.props||this.type==="light"&&"ior"in a.props&&!this.hasValue("ior")||"category"in a.props||"visible"in a.props||"noiseType"in a.props?(e.scene.markNeedsUpdateRendererDirty(i),!0):(function(o,l,c,u){let s=!1;for(let[h,S]of Object.entries(o)){if(h==="bumpMap"||h==="roughnessMap"){s=!0;continue}if(!h||S===void 0)continue;if(xo(h,c,u,l)){h==="visible"&&c.type==="light"&&(s=!0);continue}c.visible=u.visible;let g=c.uniforms[`f${c.id}_${h}`];if(g){if(!(g instanceof Ua))switch(s=s||_o(c,h,S),g.constructor){case Yt:if(typeof S=="string"){let T=l.getColor(S);T&&(g.value=T);break}{let T=S;g.value instanceof Gr?g.value=new qn(T.r,T.g,T.b,T.a):g.setRGBA(T);break}case hn:if(typeof S=="string"){let T=l.getColor(S);T&&(g.value=T);break}{let T=S;g.value instanceof Gr?g.value=new qn(T.r,T.g,T.b,T.a):g.value.setRGBA(T.r,T.g,T.b,T.a);break}case Ae:{let T=S;g.value.setX(T[0]),g.value.setY(T[1]);break}case ke:{let T=S;g.value.setX(T[0]),g.value.setY(T[1]),g.value.setZ(T[2]);break}case nn:Ma(S,l,c);break;case An:g.value=S.map(T=>new ae(...T));break;default:g.value=S}}else _o(c,h,S)&&(s=!0)}return s})(a.props,e.shared,this,n)||r}else if(a.path[0]==="texture")return!("texture"in n)&&!("video"in n)||Ma(a.props,e.shared,this)||r;return r}dispose(){if(Rc(this)){let t=this.uniforms[`f${this.id}_texture`];if(!t)return!1;let n=t;n.image instanceof ha||n.image.deref()}}hasValueByKey(t){return this.uniforms[t]!==void 0}hasValue(t){return this.hasValueByKey(`f${this.id}_${t}`)}setValue(t,n){let e=`f${this.id}_${t}`;if(this.hasValueByKey(e)&&n!==void 0&&(this.uniforms[e].value=n,t==="noiseStrength"&&this.noiseCompiledIn===!1&&typeof n=="number"&&n!==0&&this.onNoiseMismatch!==void 0)){let i=this.onNoiseMismatch;this.onNoiseMismatch=void 0,i(n)&&(this.noiseCompiledIn=!0)}}getNode(t){let n=`f${this.id}_${t}`;if(this.hasValueByKey(n))return this.uniforms[n]}getValue(t){let n=`f${this.id}_${t}`;if(this.hasValueByKey(n))return this.uniforms[n].value}getName(t){let n=/f\d+_(.*)/.exec(t);if(n&&n.length>1)return n[1];console.log(`Layer.getName: error ${t}`)}getNames(){let t=[];for(let n in this.uniforms){let e=this.getName(n);e&&t.push(e)}return t}},qt=class extends hi{constructor(t,n,e,i,a,r,o,l,c){super(t,n,e,i,c),this.params=i,this.color=a,this.mode=r,this.alpha=o,this.isMask=l}},Gs=class extends hi{constructor(t,n,e,i,a,r){super(t,n,e,i,r),this.position=a}},Qe=class extends hi{constructor(t,n,e,i,a,r){super(t,n,e,a,r),this.node=i}static createLightLayer(t,n,e,i){let a,r,o=new X(Ln(e.alpha,i)),l=new kt(e.mode),c=new X(e.bumpMapIntensity),u=new X(Ln(e.alphaOverride,i));if(e.visible)if(e.category==="lambert"){a=new Qd;let s=new Yt(i.color(e.emissive)??0),h=new Pe(e.occlusion??!0);r={emissive:s,occlusion:h},a.emissive=s,a.occlusion=h}else if(e.category==="toon"){a=new tf;let s=new X(e.shininess??30),h=new Yt(i.color(e.specular)??1118481);r={shininess:s,specular:h},a.shininess=s,a.specular=h}else if(e.category==="physical"){a=new Ea;let s=new X(e.roughness??.3),h=new X(e.metalness??0),S=new X(e.reflectivity??.5),g=new Pe(e.occlusion??!0);if(r={roughness:s,metalness:h,reflectivity:S,occlusion:g},a.roughness=s,a.roughnessMapChannel=e.roughnessMapChannel??"luminance",a.metalnessMapChannel=e.metalnessMapChannel??"b",e.normalMap&&(a.normalScale=new X(e.normalScale??1),r.normalScale=a.normalScale),a.metalness=h,a.reflectivity=S,(e.ior!==void 0||(e.transmission??0)>0)&&(a.ior=new X(e.ior??1.5),r.ior=a.ior,a.specularIntensity=new X(e.specularIntensity??1),a.specularTint=new Yt(i.color(e.specularColor??{r:1,g:1,b:1})),r.specularIntensity=a.specularIntensity,r.specularColor=a.specularTint),(e.transmission??0)>0){let T={transmission:new X(e.transmission??0),ior:a.ior,dispersionScale:new X(e.dispersionScale??0),dispersionAbbeNumber:new X(e.dispersionAbbeNumber??20),estimatedThickness:new X(e.estimatedThickness??10),thinWalled:new Pe(e.thinWalled===!0),attenuationDistance:new X(e.attenuationDistance??0),attenuationColor:new Yt(i.color(e.attenuationColor??{r:1,g:1,b:1}))};a.optics=T,Object.assign(r,T)}a.occlusion=g}else{a=new ef;let s=new X(e.shininess??30),h=new Yt(e.specular!==void 0?i.color(e.specular)??1118481:1118481),S=new Pe(e.occlusion??!0);r={shininess:s,specular:h,occlusion:S},a.shininess=s,a.specular=h,a.occlusion=S}else a=new Bs,r={};return a.alpha=new X(1),a.shadingAlpha=o,a.shadingBlend=l,a.bumpMapIntensity=c,a.alphaOverride=u,r.alpha=a.shadingAlpha,r.mode=a.shadingBlend,r.bumpMapIntensity=a.bumpMapIntensity,r.alphaOverride=a.alphaOverride,new Qe(t,n,e,a,r,i)}get category(){return this.node.category}};function Re(t){return{alpha:new X(t.alpha??1),mode:new kt(t.mode??0),isMask:new Pe(t.isMask??!1)}}function xo(t,n,e,i){if(e.type==="displace"&&(t==="intensity"||t==="visible")){let a=n.uniforms[`f${n.id}_intensity`];return a?(a.value=(pt(e.intensity,i)??1)*(e.visible?1:0),a):void 0}if(e.type!=="displace"&&(t==="alpha"||t==="visible")){let a=n.uniforms[`f${n.id}_alpha`];if(!a)return;if(a.value=Ln(e.alpha,i)*(e.visible?1:0),e.type==="outline"&&t==="visible"){let r=n.uniforms[`f${n.id}_compensation`];r&&(r.value=e.compensation&&e.visible)}return a}}function Ce(t,n,e,i,a,r,o=[]){let l=e;for(let c of o)c in l&&(l=l[c]);for(let c of t)c in l&&a.getVariable(l[c],["material",r,"layer",i,...o,String(c)]);for(let c of n)Array.isArray(l[c])&&l[c].forEach((u,s)=>{a.getVariable(u,["material",r,"layer",i,...o,String(c),s===0?"x":s===1?"y":"z"])})}var Ia=class extends _e{constructor(){super(void 0),this.isClassicNodeMaterial=!0,this.flatShading=!1,this.needsJitter=!0,this.shadersPatchedForShapeBlend=!1,this.depthPrepass=!1,this.depthPrepassTwins=[],this.nodeExtensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.nodeContextUuid=0,this.fog=!0,this.dithering=!0,this.vertexColors=!0,this.transparent=!0}applyDepthPrepassPolicy(){let t=Hc({transparent:this.transparent,depthTest:this.depthTest,wireframe:this.wireframe,shapeBlend:this.defines?.SHAPEBLEND!==void 0,data:this.data});this.depthPrepass=t,this.depthWrite=!t}customProgramCacheKey(){return""}},So=!1,Hs=class extends Ia{constructor(t,n,e,i){super(),this.flatShading=t,this.side=n,this.wireframe=e,this.root=i}updateAfterBuild(){let t=this.root;this.lights=t.lights,this.vertexShader=t.vertexShader,this.fragmentShader=t.fragmentShader,Object.assign(this.defines,t.defines),Object.assign(this.uniforms,t.uniforms),this.nodeExtensions=t.nodeExtensions,this.transparent=t.transparent,this.applyDepthPrepassPolicy(),this.cacheKey=t.customProgramCacheKey()+"flat"+this.flatShading+this.side}getDepthPrepassTwin(t){return ks(this,this.root,t)}onBeforeCompile(t,n){this.root.onBeforeCompile(t)}get data(){return this.root.data}get category(){return this.root.category}get hasAO(){return this.root.hasAO}getFlavor(t,n,e,i){return this.root.getFlavor(t,n,e,i)}get layers(){return this.root.layers}get fragment(){return this.root.fragment}getLayersOfType(t){return this.root.getLayersOfType(t)}getLayerByUuid(t){return this.root.getLayerByUuid(t)}setTransparent(t,n){this.root.setTransparent(t,n)}ensureRainbowNoiseCompiled(t,n){return this.root.ensureRainbowNoiseCompiled(t,n)}updateByOp(t,n,e){this.root.updateByOp(t,n,e)}nodeMaterialDispose(){this.root.nodeMaterialDispose()}},nf=class extends Hs{constructor(t,n,e){super(t,n,!1,e),this.isDepthPrepassMaterial=!0,this.cutoffUniform={value:kc},this.colorWrite=!1,this.depthWrite=!0}updateAfterBuild(){super.updateAfterBuild(),this.uniforms.alphaDiscardCutoff=this.cutoffUniform,this.colorWrite=!1,this.depthWrite=!0}onBeforeCompile(t,n){super.onBeforeCompile(t,n),t.uniforms=this.uniforms}applyDepthPrepassPolicy(){this.depthPrepass=!1}getDepthPrepassTwin(){return this}};function ks(t,n,e){let i=t.depthPrepassTwins[e];return i===void 0&&(i=new nf(t.flatShading,e,n),i.needsJitter=n.needsJitter,i.updateAfterBuild(),t.depthPrepassTwins[e]=i,n.depthTwins.push(i)),i}var Ws=class extends Ia{constructor(t,n,e=!0){super(),this.data=t,this.allowVariableSaves=e,this.graphParameters=new Nc,this.hasGraphImage=i=>this.lastContext.shared.hasImage(i),this.layerIdGen=0,this.flavors=[],this.depthTwins=[],this.masks={},this.type="NodeMaterial",this.forceRainbowNoise=new Set,this.syntheticMapLayers=new Map,this.updaters=[],this.needsJitter=n.shared.needsJitter,ue.startContext(this),this.reset0(t,n),ue.endContext(this)}get graphSceneSeconds(){return this.lastContext.shared.graphTime.seconds}get materialGraphDocument(){return this.graphParameters.posed(this.graphDocument)}setGraphParameter(t,n){this.graphParameters.set(t,n)}setTransparent(t,n){let e=this.transparent!==t;if(e){this.transparent=t,this.needsUpdate=!0;for(let i of this.flavors)i!==void 0&&(i.transparent=t,i.needsUpdate=!0);for(let i of this.depthTwins)i.transparent=t,i.needsUpdate=!0}this.applyDepthPrepassPolicy();for(let i of this.flavors)i?.applyDepthPrepassPolicy();!e||n?.markNeedsUpdateRendererDirty(this)}getDepthPrepassTwin(t){return ks(this,this,t)}get nodeMaterial(){return this}getFlavor(t,n,e,i){let a=e?6:(t?3:0)+n;if(a+=7*((i?.resolutionLevel??0)-(i?.useChildrenColors?4:0)),a===0)return this;this.flavors===void 0&&(this.flavors=[]),a-=1;let r=this.flavors[a];return r===void 0&&(r=new Hs(t,n,e,this),r.needsJitter=this.needsJitter,this.flavors[a]=r,r.flatShading=t,r.side=n,r.updateAfterBuild(),i&&(r.defines.SHAPEBLEND=i.resolutionLevel,r.defines.SHAPEBLEND_C=i.useChildrenColors?1:0,r.applyDepthPrepassPolicy())),r}get fragment(){return this.lightLayer.node}get category(){return this.lightLayer.category}get hasAO(){return this.lightLayer.getNode("occlusion")?.value??!1}ensureRainbowNoiseCompiled(t,n){let e=this.data.layers?.data(t);return e!==void 0&&e.type==="rainbow"&&(!this.forceRainbowNoise.has(t)&&!La(e.noiseStrength)||this.getLayerByUuid(t)?.noiseCompiledIn===!1)&&(this.forceRainbowNoise.add(t),ue.startContext(this),this.reset0(this.data,this.lastContext),ue.endContext(this),n!==void 0&&this.getLayerByUuid(t)?.setValue("noiseStrength",n),!0)}reset(t,n,e=!1){ue.startContext(this),(this.data!==t||e)&&this.reset0(t,n),ue.endContext(this)}reset0(t,n){this.lastContext=n;let e=t.graphSurface??(t===this.data?this.graphDocument?.graphSurface:void 0);this.graphParameters.clear(),(t.graph||t!==this.data)&&(this.graphDocument=t.graphSurface?.computed?.length||t.graphSurface?.traceOnly?.length||t.graphSurface?.liveLighting?.length||t.graphSurface?.traceLighting?.length?t:void 0),this.graphParameters.trackTraceTime(this.graphDocument,n.shared.graphTime),t=Ic(t),this.data=t;let i=t.layers??Oc.defaultTwoLayerData("phong").layers,a=[];for(let r of i)try{let o=hi.create(this.layerIdGen++,r.id,r.data,n.shared,this.forceRainbowNoise.has(r.id)?{forceRainbowNoise:!0}:void 0);if(o.type==="rainbow"&&o.noiseCompiledIn===!1){let l=r.id;o.onNoiseMismatch=c=>this.ensureRainbowNoiseCompiled(l,c)}a.push(o)}catch(o){console.warn(`[spe] material layer '${r?.data?.type}' (${r?.id}) failed to build — skipping this layer`,o)}this.layers=a,Fc(a,e),this.layers.reverse(),this.name=t.name??"Untitled Material",this.onUpdate(n.shared),this.setTransparent(Ei(t,n.shared),n.scene),this.saveVariableLocations(n)}onVariableUpdate(t,n,e){if(t[0]==="alphaOverride")this.setTransparent(Ei(this.data,e.shared),e.scene),this.lightLayer.setValue("alphaOverride",Math.max(0,Math.min(Number(n)/100,1)));else if(t[0]==="layer"){let i=t[1],a=t[2];if(i&&a){let r=this.layers.find(o=>o.uuid===i);if(r?.hasValue(a))if(zc(r.type,a))a==="alpha"&&this.setTransparent(Ei(this.data,e.shared),e.scene),r.setValue(a,Bc(a,n,r.data.visible));else{let o=r.getValue(a),l=t[3],c=t[4];if(o instanceof Bi){let u,s=o[l];return typeof s=="number"?u=Number(n):s.isVector2&&(u=s.toArray(),c==="x"?u[0]=Number(n):c==="y"&&(u[1]=Number(n))),void Ma({[l]:u},e.shared,r)}(l==="x"||l==="y"||l==="z")&&o.isVector3||(l==="x"||l==="y")&&o.isVector2?o[l]=Number(n):r.setValue(a,n)}}}}saveVariableLocations(t){if(!this.allowVariableSaves)return;let n=this.data.layers?.find(e=>e.data.type==="light");n&&t.shared.getVariable(n.data.alphaOverride,["material",this.uuid,"alphaOverride"]),this.data.layers?.forEach(e=>{"alpha"in e.data&&typeof e.data.alpha=="string"&&t.shared.getVariable(e.data.alpha,["material",this.uuid,"layer",e.id,"alpha"]),e.data.type==="displace"?e.data.displacementType==="noise"?Ce(["intensity","scale","movement","smoothness","seed","highCut","lowCut"],["offset"],e.data,e.id,t.shared,this.uuid):Ce(["intensity"],[],e.data,e.id,t.shared,this.uuid):e.data.type==="depth"?Ce(["near","far"],["origin","direction"],e.data,e.id,t.shared,this.uuid):e.data.type==="cavity"?Ce(["ridge","valley"],[],e.data,e.id,t.shared,this.uuid):e.data.type==="fresnel"?Ce(["bias","scale","intensity","factor"],[],e.data,e.id,t.shared,this.uuid):e.data.type==="dust"?Ce(["coverage","softness","noiseStrength","noiseScale"],[],e.data,e.id,t.shared,this.uuid):e.data.type==="subsurface"?Ce(["radius","thickness"],[],e.data,e.id,t.shared,this.uuid):e.data.type==="rainbow"?Ce(["filmThickness","movement","noiseStrength","noiseScale"],["offset","wavelengths"],e.data,e.id,t.shared,this.uuid):e.data.type==="noise"?Ce(["scale","move","seed","highCut","lowCut","smoothness"],["size","distortion","fA","fB"],e.data,e.id,t.shared,this.uuid):e.data.type==="pattern"?Ce(["blending","size","variation","smoothness","zigzag","rotation"],["offset","frequency","vertical","horizontal"],e.data,e.id,t.shared,this.uuid):e.data.type==="outline"?Ce(["outlineWidth","contourWidth","outlineThreshold","contourThreshold","outlineSmoothing","contourFrequency"],["contourDirection"],e.data,e.id,t.shared,this.uuid):e.data.type==="toon"?Ce(["noiseStrength","noiseScale"],["offset","source"],e.data,e.id,t.shared,this.uuid):e.data.type==="transmission"?Ce(["roughness","thickness","ior"],[],e.data,e.id,t.shared,this.uuid):e.data.type==="texture"||e.data.type==="video"?(Ce([],["size"],e.data,e.id,t.shared,this.uuid),Ce(["rotation"],["repeat","offset"],e.data,e.id,t.shared,this.uuid,["texture"])):e.data.type==="gradient"?Ce(["angle"],["offset","morph"],e.data,e.id,t.shared,this.uuid):e.data.type==="matcap"&&Ce(["rotation"],[],e.data,e.id,t.shared,this.uuid,["texture"])})}getLayersOfType(t){return this.layers.filter(n=>n.type===t)}getLayerByUuid(t){return this.layers.find(n=>n.uuid===t)}onUpdate(t){this.lightLayer=this.layers.find(n=>n instanceof Qe),this.lightLayer===void 0&&(this.lightLayer=Qe.createLightLayer(0,"",{...ma.defaultData("light","phong"),visible:!1},t)),this.dispose();for(let n of this.flavors)n&&n.dispose();for(let n of this.depthTwins)n.dispose();this.applyTextureMaps(t),this.applyMasks(),this.blendColors(),this.blendAfterColors(),this.blendPositions(),this.build(),this.nodeContextUuid=0}syntheticMapNode(t,n){let e=this.syntheticMapLayers.get(t);if(e===void 0)try{let a=ma.defaultData("texture"),r={...a,visible:!1,texture:{...a.texture,image:t.image,wrapping:t.wrapping??1e3,offset:t.offset??[0,0],repeat:t.repeat??[1,1],rotation:t.rotation??0,minFilter:t.minFilter??1008,magFilter:t.magFilter??1006},uvChannel:Qo.of(t.uvChannel)};e=hi.create(this.layerIdGen++,`mapImage${this.layerIdGen}`,r,n),this.syntheticMapLayers.set(t,e)}catch(a){return void console.warn("[spe] light-layer map image failed to build — skipped",a)}let i=e.color;return i instanceof Wn?i:void 0}applyTextureMaps(t){let n=this.layers.find(l=>l instanceof Qe);if(!n)return;let e=n.data,i=e.bumpMap,a=e.roughnessMap;n.node.bumpMap=void 0,n.node.roughnessMap=void 0;for(let l of this.syntheticMapLayers.values())l.dispose();this.syntheticMapLayers.clear(),Mi.is(i)&&(n.node.bumpMap=this.syntheticMapNode(i,t)),Mi.is(a)&&(n.node.roughnessMap=this.syntheticMapNode(a,t));let r=e;if(n.node instanceof Ea){let l=n.node;l.metalnessMap=Mi.is(r.metalnessMap)?this.syntheticMapNode(r.metalnessMap,t):void 0,l.normalMap=Mi.is(r.normalMap)?this.syntheticMapNode(r.normalMap,t):void 0}let o=this.materialGraphDocument;if(o?.graph&&o.graphSurface&&n.node instanceof Ea){let l=o.graph,c=new Map,u=this.data.layers.findIndex(T=>T.id===l.layer),s=this.getLayerByUuid(this.data.layers[u+1]?.id),h=n.node,S=h.optics,g={...S,ior:h.ior,specularIntensity:h.specularIntensity,specularColor:h.specularTint};for(let T of[...o.graphSurface.computed??[],...o.graphSurface.liveLighting??[]]){let d=Object.hasOwn(g,T)?g[T]:void 0,w=kr(T)?d:T==="baseColor"?s?.color:n.node[T==="normal"?"normalMap":T==="roughness"?"roughnessMap":"metalnessMap"];if(!(w&&(d||w instanceof Wn)&&l.outputs[T]))continue;let f=tl(o,T,"glsl",this.hasGraphImage);if(!f)continue;let _=f.images.map($=>{let K=c.get($)??this.syntheticMapNode({image:$},t);return K&&c.set($,K),K});if(_.some($=>!$))continue;let U=f.body,D=["vec2 coord"];f.spatial&&(D.push("vec3 graphLocal"),f.spatialBump&&D.push("vec3 graphNormal"));for(let[$,K]of f.fields)D.push(K+" "+$);let L=f.fields.map(([$])=>$);for(let $=0;$<_.length;$++)D.push("sampler2D tex"+$),U=U.replaceAll("GRAPH_SAMPLE_"+$+"(","texture(tex"+$+", ");let E=f.parameters.map(({id:$,value:K},nt)=>(D.push("float param"+nt),this.graphParameters.bind($,()=>new X(K))));f.usesSceneTime&&(D.push("float graphSeconds"),E.push(this.graphParameters.bindTime(t.graphTime,()=>new X(0))));let O="graph"+T+w.uuid.replaceAll("-",""),Z=new Y("vec4 "+O+"("+D.join(",")+"){"+U+"}"),P=($,K)=>{$.requires.uv[0]=!0,f.spatial&&($.requires.position=!0),f.spatialBump&&($.requires.normal=!0);let nt={graphTangentSign:"1.0",graphObjectIndex:"0.0",graphEdgeDistance:"0.0",graphCam:"-vViewPosition",graphModel:"modelMatrix",graphInverseModel:"inverse(modelMatrix)",graphView:"viewMatrix",graphInverseView:"inverse(viewMatrix)",graphWorldTangent:"normalize((dFdx(vWPosition)*dFdy("+K+".y)-dFdy(vWPosition)*dFdx("+K+".y))*sign(dFdx("+K+".x)*dFdy("+K+".y)-dFdy("+K+".x)*dFdx("+K+".y)))",graphWorld:"vWPosition",graphObject:"vPosition",graphWorldNormal:"normalize(vWNormal)",graphObjectNormal:"normalize(vObjectNormal)",graphIncoming:"inverseTransformDirection(normalize(isOrthographic ? vec3(0.,0.,1.) : vViewPosition),viewMatrix)",graphBack:"float(!gl_FrontFacing)",graphOrigin:"modelMatrix[3].xyz",graphScale:"vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz))",graphDepth:"0.0",graphLength:"length(vViewPosition)",graphVertexColor:"vColor"};L.includes("graphWorldNormal")&&($.requires.worldNormal=!0),L.includes("graphObjectNormal")&&($.requires.normal=!0),L.includes("graphObject")&&($.requires.position=!0),L.some(k=>["graphModel","graphInverseModel","graphOrigin","graphScale"].includes(k))&&($.requires.modelMatrix=!0),L.includes("graphVertexColor")&&($.requires.color[0]=!0);let at=[K,...f.spatial?["vPosition"]:[],...f.spatialBump?["vObjectNormal"]:[],...L.map(k=>nt[k]),..._.map(k=>k.texture.generate($,"t")),...E.map(k=>k.build($,"f"))];return $.include(Z)+"("+at.join(",")+")"};if(kr(T)&&d){let $=Vc[T].type==="color",K=T==="thinWalled",nt=(at,k)=>{let j=P(at,"vUv"),W=$?j+".rgb":K?"("+j+".x >= 0.5)":j+".x";return at.format(W,$?"v3":K?"b":"f",k)};d.generate=nt,T==="ior"&&S&&(S.ior.generate=nt)}else w instanceof Wn&&(w.graphSample=P)}}!So&&(typeof r.metalnessMap=="string"||typeof r.normalMap=="string"||r.aoMap!==void 0||r.emissiveMap!==void 0||r.clearcoat!==void 0||r.sheen!==void 0||r.iridescence!==void 0||r.emissive!==void 0&&typeof r.emissive=="object"&&(r.emissive.r>0||r.emissive.g>0||r.emissive.b>0))&&(So=!0,console.warn("[spline] this document uses additional PBR maps or lobes that the classic WebGL pipeline does not render — the WebGPU renderer shows them"));for(let l=0;l<this.layers.length;++l){let c=this.layers[l];c instanceof qt&&c.color instanceof Wn&&(c.uuid===i&&(n.node.bumpMap=c.color),c.uuid===a&&(n.node.roughnessMap=c.color))}}updateByOp(t,n,e){if(!Gc(t)){if(ue.startContext(this),n&&(n.graphSurface||"props"in t&&Object.hasOwn(t.props,"graphSurface")))return this.reset0(n,e),e.scene.markNeedsUpdateRendererDirty(this),void ue.endContext(this);if(n!==void 0?this.data=n:n=this.data,this.setTransparent(Ei(n,e.shared),e.scene),t.path[0]==="layers"){let i=e.shared,a=t.path[1];if(a===void 0)e.scene.markNeedsUpdateRendererDirty(this),this.reset0(n,e);else{t.type===0&&t.props.occlusion!==void 0&&e.scene.markNeedsUpdateRendererDirty(this);let r=this.layers.find(o=>o.uuid===a);if(r){let o,l=n.layers.data(a);t.type===0&&("alpha"in t.props||"alphaOverride"in t.props)&&(o="alpha"in t.props?{...t.props,alpha:Ln(t.props.alpha,i,["material",this.uuid,"layer",a,"alpha"])}:{...t.props,alphaOverride:Ln(t.props.alphaOverride,i,["material",this.uuid,"alphaOverride"])}),r.updateByOp({...t,...o?{props:o}:{},path:t.path.slice(2)},l,e,this)&&this.reset0(n,e)}}}else t.type===0&&t.props.layers!==void 0&&e.scene.markNeedsUpdateRendererDirty(this),this.reset0(n,e);ue.endContext(this)}}applyMasks(){for(let t=0;t<this.layers.length;++t){let n=this.layers[t];n instanceof qt?n.color.mask=void 0:n instanceof Qe&&(n.node.mask=void 0)}for(let t=0;t<this.layers.length;++t){let n=this.layers[t];if(n instanceof qt&&n.isMask.value&&n.data.visible&&t>0){let e=t-1,i=this.layers[e];i instanceof Qe?i.node.mask=new Oe(n.color,n.alpha,Oe.MUL):i instanceof qt&&(i.isMask.value||(i.color.mask=new Oe(n.color,n.alpha,Oe.MUL)))}}}blendColors(){let t=this.layers.findIndex(e=>e instanceof qt),n=this.layers.findIndex(e=>e instanceof Qe);if(t!==-1&&t<n){let e=this.layers[t].color;for(let i=t+1;i<n;++i){let a=this.layers[i];if(a instanceof qt){if(a.isMask.value)continue;e=new mo(e,a.color,a.alpha,a.mode)}}this.fragment.color=e}else this.fragment.color=void 0}blendAfterColors(){let t=new Vt("outgoingLight","f"),n=this.layers.findIndex(e=>e instanceof Qe);if(this.layers.length>n+1){for(let e=n+1;e<this.layers.length;++e){let i=this.layers[e];if(i instanceof qt){if(i.isMask.value)continue;t=new mo(t,i.color,i.alpha,i.mode)}}this.fragment.afterColor=t}else this.fragment.afterColor=void 0}blendPositions(){let t=this.layers.filter(n=>n instanceof Gs);if(t.length>0){let n=t[0].position;for(let e=1;e<t.length;++e)t[e]&&(n=new Oe(n,t[e].position,Oe.ADD),n=new Oe(n,new X(.5).setReadonly(!0),Oe.MUL));this.fragment.position=n}else this.fragment.position=void 0}getDefines(){return this.defines}getUniforms(){return this.uniforms}getVertexShader(){return this.vertexShader}getFragmentShader(){return this.fragmentShader}onBeforeCompile(t){this.shapeBlendhack&&this.shapeBlendhack(this),t.uniforms=this.uniforms,t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.extensionDerivatives=this.nodeExtensions.derivatives===!0,t.extensionFragDepth=this.nodeExtensions.fragDepth===!0,t.extensionDrawBuffers=this.nodeExtensions.drawBuffers===!0,t.extensionShaderTextureLOD=this.nodeExtensions.shaderTextureLOD===!0}clampUniformsForPreview(t,n){let e=(i,a,r)=>Math.min(Math.max(i,a),r);for(let i of this.layers)if(i.type==="displace"){let a=e(i.uniforms[`f${i.id}_intensity`].value,t,n);i.uniforms[`f${i.id}_intensity`].value=a}}updateFrame(t){for(let n=0;n<this.updaters.length;++n)t.updateNode(this.updaters[n])}build(){let t=new ps;t.needsJitter=this.needsJitter,this.lights=this.lightLayer.data.visible,t.build(this.fragment,this.fragment),this.vertexShader=t.getCode("vertex"),this.fragmentShader=t.getCode("fragment"),this.defines=t.defines,this.uniforms=t.uniforms,this.nodeExtensions=t.extensions,this.updaters=t.updaters;for(let n of this.flavors)n&&n.updateAfterBuild();for(let n of this.depthTwins)n.updateAfterBuild();return this.shadersPatchedForShapeBlend=!1,this}nodeMaterialDispose(){this.graphParameters.clear(),this.layers.forEach(t=>t.dispose());for(let t of this.syntheticMapLayers.values())t.dispose();this.syntheticMapLayers.clear(),super.dispose();for(let t of this.depthTwins)t.dispose();for(let t of this.flavors)t&&t.dispose()}assetsLoaded(){for(let t of this.layers)if(t instanceof qt){let n=t.params.texture;if(n instanceof Fi&&!n.image.loaded)return!1}for(let t of this.syntheticMapLayers.values()){let n=t.params?.texture;if(n instanceof Fi&&!n.image.loaded)return!1}return!0}};Object.defineProperties(Ia.prototype,{properties:{get:function(){return this.fragment.properties}}});var af=class extends Ws{constructor(t,n,e){super(t,n,!1),this.isClassicSharedMaterial=!0,this.uuid=e,this.allowVariableSaves=!0,this.saveVariableLocations(n)}},$s=`
vec2 receiverPlaneDepthBias(vec3 dcdx, vec3 dcdy)
{
    float det = dcdx.x * dcdy.y - dcdx.y * dcdy.x;
    
    
    float invDet = 1.0 / (abs(det) < 1e-10 ? (det < 0.0 ? -1e-10 : 1e-10) : det);
    return vec2(
        (dcdy.y * dcdx.z - dcdx.y * dcdy.z) * invDet,
        (dcdx.x * dcdy.z - dcdy.x * dcdx.z) * invDet
    );
}




float receiverPlaneAdjust(vec2 dzduv, vec2 offset)
{
    return clamp(dot(dzduv, offset), -0.05, 0.05);
}
`,Kn=globalThis,To=Kn.__SPE_ORIGINAL_LIGHTS_FRAGMENT_BEGIN__??(Kn.__SPE_ORIGINAL_LIGHTS_FRAGMENT_BEGIN__=ft.lights_fragment_begin),bo=Kn.__SPE_ORIGINAL_SHADOWMASK_PARS__??(Kn.__SPE_ORIGINAL_SHADOWMASK_PARS__=ft.shadowmask_pars_fragment),rf=Kn.__SPE_ORIGINAL_SHADOWMAP_PARS__??(Kn.__SPE_ORIGINAL_SHADOWMAP_PARS__=ft.shadowmap_pars_fragment),Cn=null,wo=()=>{let t=rf.replaceAll("vogelDiskSample","spStockVogelDiskSample").replaceAll("interleavedGradientNoise","spStockInterleavedGradientNoise"),n=t.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),e=t.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )");if(n<0||e<=n)return t;let i=t.slice(n,e),a=i.replace(/texture\( shadowMap, vec3\( shadowCoord\.xy \+ spStockVogelDiskSample\( ([0-4]), 5, phi \) \* radius, shadowCoord\.z \) \)/g,"texture( shadowMap, vec3( shadowCoord.xy + spStockOffset$1, shadowCoord.z + receiverPlaneAdjust( spStockDzduv, spStockOffset$1 ) ) )"),r="float phi = spStockInterleavedGradientNoise( gl_FragCoord.xy ) * PI2;";return a!==i&&a.includes(r)?(i=a.replace(r,r+`
				vec2 spStockDzduv = receiverPlaneDepthBias( dFdx( shadowCoord.xyz ), dFdy( shadowCoord.xyz ) );
				vec2 spStockOffset0 = spStockVogelDiskSample( 0, 5, phi ) * radius;
				vec2 spStockOffset1 = spStockVogelDiskSample( 1, 5, phi ) * radius;
				vec2 spStockOffset2 = spStockVogelDiskSample( 2, 5, phi ) * radius;
				vec2 spStockOffset3 = spStockVogelDiskSample( 3, 5, phi ) * radius;
				vec2 spStockOffset4 = spStockVogelDiskSample( 4, 5, phi ) * radius;`),i=i.replace("#if defined( SHADOWMAP_TYPE_PCF )",$s+`
#if defined( SHADOWMAP_TYPE_PCF )`),t.slice(0,n)+i+t.slice(e)):t},Xs=`

  // Linear Fade In
  float linearFadeIn(float t) {
    return t;
  }


  // linear fade out
  float linearFadeOut(float t) {
    return 1.0 - t;
  }
  
  float linearInOut(float t) {
    return t < 0.5 ? t :  (1.0 - t);  
  }

    // lerp
    float lerp(float a, float b, float t) {
      return a + (b - a) * t;
    }

  // Ease In Out Quart
  float exponentialInOut(float t) {
    return t < 0.4 ? lerp(0.0, 1.0, t / 0.4) :
    t > 0.6 ? lerp(1.0, 0.0, (t - 0.6) / 0.4) :
    1.0;
   }

  // constant
  float constant(float t) {
    return 1.0;
  } 
`,of=`
  uniform sampler2D uPosition;
  uniform float uSize;
  uniform float uSizeEnd;
  uniform vec3 uWorldOffset;
  uniform vec4 uWorldQuaternion;
  
  uniform float uRotation;
  uniform float uRotationEnd;
  uniform vec2 center;

  
  uniform float uRandScaleFactor;
  uniform float uRandRotationFactor;

  attribute vec2 ref;

  varying float v_LifeLeft;    
  varying vec2 vUv;
  varying vec2 vRef;

  

float rand(vec3 co){
  return fract(sin(dot(co.xy ,vec2(12.9898,78.233))) * 43758.5453);
}

vec3 applyQuaternionToVector( vec4 q, vec3 v ){
  return v + 2.0 * cross( q.xyz, cross( q.xyz, v ) + q.w * v );
}

vec3 applyForce(vec3 force, float mass) {
  vec3 acceleration = force / mass;
    
  return acceleration;
}

  ${Xs}
`,sf=`
  uniform vec4 uColor;                
  uniform vec4 uColor2;               
  uniform sampler2D uTexture;         
  varying float v_LifeLeft;   
  varying vec2 vUv;
  varying vec2 vRef;

  float random(vec2 co) {
    return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
  }
  `+Xs+`  
  
vec3 rgb2xyz (in vec3 rgb) {
    float r = rgb.r;
	float g = rgb.g;
	float b = rgb.b;

	r = r > 0.04045 ? pow(((r + 0.055) / 1.055), 2.4) : (r / 12.92);
	g = g > 0.04045 ? pow(((g + 0.055) / 1.055), 2.4) : (g / 12.92);
	b = b > 0.04045 ? pow(((b + 0.055) / 1.055), 2.4) : (b / 12.92);

	float x = (r * 0.4124) + (g * 0.3576) + (b * 0.1805);
	float y = (r * 0.2126) + (g * 0.7152) + (b * 0.0722);
	float z = (r * 0.0193) + (g * 0.1192) + (b * 0.9505);
    
    vec3 xyz = vec3(
        (r * 0.4124) + (g * 0.3576) + (b * 0.1805) * 100.0,
        (r * 0.2126) + (g * 0.7152) + (b * 0.0722) * 100.0,
        (r * 0.0193) + (g * 0.1192) + (b * 0.9505) * 100.0
    );
    return(xyz);
}

vec3 xyz2lab (in vec3 xyz) {
	float x = xyz.x / 95.047;
	float y = xyz.y / 100.0;
	float z = xyz.z / 108.883;

	x = x > 0.008856 ? pow(x, 1.0 / 3.0) : (7.787 * x) + (16.0 / 116.0);
	y = y > 0.008856 ? pow(y, 1.0 / 3.0) : (7.787 * y) + (16.0 / 116.0);
	z = z > 0.008856 ? pow(z, 1.0 / 3.0) : (7.787 * z) + (16.0 / 116.0);

    vec3 lab = vec3((116.0 * y) - 16.0, 500.0 * (x - y), 200.0 * (y - z));
    return(lab);
}

vec3 rgb2lab(in vec3 rgb) {
    vec3 xyz = rgb2xyz(rgb);
    vec3 lab = xyz2lab(xyz);
    return(lab);
}

vec3 xyz2rgb (in vec3 xyz) {
	float x = xyz.x / 100.0;
	float y = xyz.y / 100.0;
	float z = xyz.z / 100.0;
	
    
	float r = (x *  3.2406) + (y * -1.5372) + (z * -0.4986);
	float g = (x * -0.9689) + (y *  1.8758) + (z *  0.0415);
	float b = (x *  0.0557) + (y * -0.2040) + (z *  1.0570);

	r = r > 0.0031308 ? ((1.055 * pow(r, 1.0 / 2.4)) - 0.055) : r * 12.92;
	g = g > 0.0031308 ? ((1.055 * pow(g, 1.0 / 2.4)) - 0.055) : g * 12.92;
	b = b > 0.0031308 ? ((1.055 * pow(b, 1.0 / 2.4)) - 0.055) : b * 12.92;

	r = min(max(0.0, r), 1.0);
	g = min(max(0.0, g), 1.0);
	b = min(max(0.0, b), 1.0);

	return(vec3(r, g, b));
}

vec3 lab2xyz (in vec3 lab) {
    float l = lab.x;
	float a = lab.y;
	float b = lab.z;

  	float y = (l + 16.0) / 116.0;
	float x = a / 500.0 + y;
	float z = y - b / 200.0;

	float y2 = pow(y, 3.0);
	float x2 = pow(x, 3.0);
	float z2 = pow(z, 3.0);

  	y = y2 > 0.008856 ? y2 : (y - 16.0 / 116.0) / 7.787;
	x = x2 > 0.008856 ? x2 : (x - 16.0 / 116.0) / 7.787;
	z = z2 > 0.008856 ? z2 : (z - 16.0 / 116.0) / 7.787;

	x *= 95.047;
	y *= 100.0;
	z *= 108.883;

	return(vec3(x, y, z));
}
vec3 lab2rgb (in vec3 lab) {
    vec3 xyz = lab2xyz(lab);
    vec3 rgb = xyz2rgb(xyz);
    return(rgb);
}



`,lf=class extends _e{constructor(t,n){super(),this.needsJitter=!0,this.type="ParticleMaterial",this.nodeExtensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.easeOpacity="linearFadeIn",this.easeSize="linearFadeIn",this.useSizeEnd=!1,this.isColoringRandom=!1,this.init(t,n),this.context=n}reset(){}init(t,n){this.transparent=!0,this.depthTest=!0,this.depthWrite=!1,this.easeOpacity=t.ease,this.easeSize=t.easeSize,this.layers=[],ue.startContext(ue.globalContext),this.lightLayer=new Qe(0,"",{...ma.defaultData("light","phong"),visible:!1},new Bs,{},n.shared),ue.endContext(ue.globalContext),this.build()}updateState(t){t.coloring!==void 0&&(this.isColoringRandom=t.coloring==="random"),t.color!==void 0&&(t.color instanceof Array?this.uniforms.uColor.value=t.color:this.uniforms.uColor.value=this.context.shared.color(t.color)),t.color2!==void 0&&(t.color2 instanceof Array?this.uniforms.uColor2.value=t.color2:this.uniforms.uColor2.value=this.context.shared.color(t.color2)),t.size!==void 0&&(this.uniforms.uSize.value=t.size[0],this.uniforms.uSizeEnd.value=t.size[1],t.size[0]!==t.size[1]?this.useSizeEnd=!0:this.useSizeEnd=!1),t.ease!==void 0&&(this.easeOpacity=t.ease,this.build()),t.easeSize!==void 0&&(this.easeSize=t.easeSize,this.build()),this.needsUpdate=!0}onBeforeCompile(t){this.build(),t.defines=this.defines,t.uniforms=this.uniforms,t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader}build(){let t=new ps;return t.needsJitter=this.needsJitter,t.addFragmentParsCode(`
layout(location = 1) out vec4 gVelocity;
`),t.buildShader("vertex",this.fragment),t.buildShader("fragment",this.fragment),t.addFragmentFinalCode(`
    
    if (gl_FragColor.a <= 0.0) discard;

    gVelocity = vec4(0.0, 0.0, 0.0, 1.0);
`),this.isColoringRandom&&t.define("USE_RANDOM_COLORING"),this.useSizeEnd&&t.define("USE_SIZE_END"),t.addVertexParsCode(of),t.addFragmentParsCode(sf),t.addVertexFinalCode((({easeSize:n="linearFadeOut"})=>`
  vUv = uv;  
  vRef = ref;
  
  float lifeLeft = texture2D(uPosition, ref).w;
  v_LifeLeft = lifeLeft;
  
  vec3 pos = texture2D(uPosition, ref).rgb - uWorldOffset;
  
  pos = applyQuaternionToVector(uWorldQuaternion, pos);  
            
  #ifdef  USE_SIZE_END
    
    float t = 1. - lifeLeft;
    float currentSize = mix(uSize, uSizeEnd, t); 
    vec3 scaledPosition = position * vec3(currentSize);
  #else
    
    float easeSize = ${n}(1. - lifeLeft);
    
    vec3 scaledPosition = position * vec3(uSize * easeSize);
  #endif

  
  vec2 scale;
  scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
  scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );    
  
  float randRef = rand(ref);
  scale *= (1.0 - (uRandScaleFactor * randRef));
  
  float randRotation =  2.0 * PI * ( uRandRotationFactor * randRef);
  float originalRotation = (1.0 - uRotation) * 2.0 * PI;
  float originalRotationEnd = (1.0 - uRotationEnd) * 2.0 * PI;
  
  float finalRotation = mix(originalRotation + randRotation, originalRotationEnd + randRotation, lifeLeft);

  vec2 alignedPosition = ( scaledPosition.xy - ( center - vec2( 0.5 ) ) ) * scale;
  vec2 rotatedPosition;
  rotatedPosition.x = cos( finalRotation ) * alignedPosition.x - sin( finalRotation ) * alignedPosition.y;
  rotatedPosition.y = sin( finalRotation ) * alignedPosition.x + cos( finalRotation ) * alignedPosition.y;
  
  mat4 instanceMatrix = mat4(
    vec4(1.0, 0.0, 0.0, 0.0),
    vec4(0.0, 1.0, 0.0, 0.0),
    vec4(0.0, 0.0, 1.0, 0.0),
    vec4(pos.x, pos.y, pos.z, 1.0)
  );  

  mvPosition = modelViewMatrix * instanceMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
  mvPosition.xy += rotatedPosition;
  gl_Position = projectionMatrix  * mvPosition;   
`)({easeSize:this.easeSize})),t.addFragmentFinalCode((({easeOpacity:n="linearFadeOut"})=>`  
  
  if (v_LifeLeft <= 0.005 ) {
    discard;
  }

  #ifdef USE_RANDOM_COLORING
    float randVal = random(vRef); 
    vec4 color = mix(uColor, uColor2, randVal); 
  #else
    vec4 color = mix(uColor, uColor2, 1. - v_LifeLeft);
  #endif

  
  float finalAlpha = ${n}(1. - v_LifeLeft);  
  vec4 textureColor = texture2D(uTexture, vUv).rgba; 
  finalColor = textureColor.rgb * color.rgb;
  finalAlpha = color.a * textureColor.a * finalAlpha;
  
  gl_FragColor = vec4(finalColor, finalAlpha);     

`)({easeOpacity:this.easeOpacity})),this.vertexShader=t.getCode("vertex"),this.fragmentShader=t.getCode("fragment"),this.defines=t.defines,this.uniforms={...t.uniforms,...this.uniforms},this.nodeExtensions=t.extensions,this}get nodeMaterial(){return this}get fragment(){return this.lightLayer.node}getDefines(){return this.defines}nodeMaterialDispose(){this.layers.forEach(t=>t.dispose()),super.dispose()}},cf=new Io(-1,1,1,-1,0,1),uf=new class extends Ra{constructor(){super(),this.setAttribute("position",new Ui([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ui([0,2,0,0,2,0],2))}},df=class{constructor(t){this._mesh=new jn(uf,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,cf)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}},ff=class{constructor(t,n,e){this.variables=[],this.currentTextureIndex=0;let i=ze,a={passThruTexture:{value:null}},r=c(`uniform sampler2D passThruTexture;

void main() {

	vec2 uv = gl_FragCoord.xy / resolution.xy;

	gl_FragColor = texture2D( passThruTexture, uv );

}
`,a),o=new df(r);function l(u){u.defines.resolution="vec2( "+t.toFixed(1)+", "+n.toFixed(1)+" )"}function c(u,s){let h=new _e({name:"GPUComputationShader",uniforms:s=s||{},vertexShader:`void main()	{

	gl_Position = vec4( position, 1.0 );

}
`,fragmentShader:u});return l(h),h}this.setDataType=function(u){return i=u,this},this.addVariable=function(u,s,h){let S={name:u,initialValueTexture:h,material:this.createShaderMaterial(s),dependencies:null,renderTargets:[],wrapS:null,wrapT:null,minFilter:Te,magFilter:Te};return this.variables.push(S),S},this.setVariableDependencies=function(u,s){u.dependencies=s},this.init=function(){if(e.capabilities.maxVertexTextures===0)return"No support for vertex shader textures.";for(let u=0;u<this.variables.length;u++){let s=this.variables[u];s.renderTargets[0]=this.createRenderTarget(t,n,s.wrapS,s.wrapT,s.minFilter,s.magFilter),s.renderTargets[1]=this.createRenderTarget(t,n,s.wrapS,s.wrapT,s.minFilter,s.magFilter),this.renderTexture(s.initialValueTexture,s.renderTargets[0]),this.renderTexture(s.initialValueTexture,s.renderTargets[1]);let h=s.material,S=h.uniforms;if(s.dependencies!==null)for(let g=0;g<s.dependencies.length;g++){let T=s.dependencies[g];if(T.name!==s.name){let d=!1;for(let w=0;w<this.variables.length;w++)if(T.name===this.variables[w].name){d=!0;break}if(!d)return"Variable dependency not found. Variable="+s.name+", dependency="+T.name}S[T.name]={value:null},h.fragmentShader=`
uniform sampler2D `+T.name+`;
`+h.fragmentShader}}return this.currentTextureIndex=0,null},this.compute=function(){let u=this.currentTextureIndex,s=this.currentTextureIndex===0?1:0;for(let h=0,S=this.variables.length;h<S;h++){let g=this.variables[h];if(g.dependencies!==null){let T=g.material.uniforms;for(let d=0,w=g.dependencies.length;d<w;d++){let f=g.dependencies[d];T[f.name].value=f.renderTargets[u].texture}}this.doRenderTarget(g.material,g.renderTargets[s])}this.currentTextureIndex=s},this.getCurrentRenderTarget=function(u){return u.renderTargets[this.currentTextureIndex]},this.getAlternateRenderTarget=function(u){return u.renderTargets[this.currentTextureIndex===0?1:0]},this.dispose=function(){o.dispose();let u=this.variables;for(let s=0;s<u.length;s++){let h=u[s];h.initialValueTexture&&h.initialValueTexture.dispose();let S=h.renderTargets;for(let g=0;g<S.length;g++)S[g].dispose();h.material.dispose()}},this.addResolutionDefine=l,this.createShaderMaterial=c,this.createRenderTarget=function(u,s,h,S,g,T){return new le(u=u||t,s=s||n,{wrapS:h=h||De,wrapT:S=S||De,minFilter:g=g||Te,magFilter:T=T||Te,format:bn,type:i,depthBuffer:!1})},this.createTexture=function(){let u=new Float32Array(t*n*4),s=new Li(u,t,n,bn,ze);return s.needsUpdate=!0,s},this.renderTexture=function(u,s){a.passThruTexture.value=u,this.doRenderTarget(r,s),a.passThruTexture.value=null},this.doRenderTarget=function(u,s){let h=e.getRenderTarget(),S=e.xr.enabled,g=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,o.material=u,e.setRenderTarget(s),o.render(e),o.material=r,e.xr.enabled=S,e.shadowMap.autoUpdate=g,e.setRenderTarget(h)}}};function Eo(t,n,e,i){let a=e,r=a.type==="texture"?a.texture.image!=null?i.uiBuffer(a.texture.image)??i.image(a.texture.image):i.getImage(""):i.video(a.texture.video),o=new Fi(r,a.texture.wrapping??(a.type==="texture"?1e3:1001),a.texture.minFilter??1008,a.texture.magFilter??1006),l=new Yd(r),c=new Kd(ci(a.texture.repeat??[1,1],i),ci(a.texture.offset??[0,0],i),pt(a.texture.rotation??0,i)),u=new X(a.crop?1:0),s=new kt(a.projection??0),h=new kt(["x","y","z"].indexOf(a.axis)??0),S=a.projectionAxis?["x","y","z"].indexOf(a.projectionAxis):-1,g=new kt(a.side??0),T=new Ae(a.size?new _t(...ci(a.size,i)):new _t(100,100)),d=new X(a.blending??0),w=new X(Ln(a.alpha,i)),f=new kt(a.mode??0),_=new Pe(a.isMask??!1),U=new Wn(o,l,u,s,h,g,T,d,c,w,f,_,S,Qo.of(a.uvChannel)),D=new Vt(U.calpha,"f");return new qt(t,n,a,{texture:o,textureSize:l,crop:u,projection:s,axis:h,side:g,size:T,blending:d,mat:c,alpha:w,mode:f,isMask:_},U,f,D,_,i)}nl({createMaterial:(t,n)=>new lf(t,n),createComputation:(t,n,e)=>new ff(t,n,e)}),Se("texture",Eo),Se("video",Eo),Se("matcap",(t,n,e,i)=>{let a=e,r=a.texture.image!=null?i.image(a.texture.image):i.getImage(""),o=new Fi(r,a.texture.wrapping??1001,a.texture.minFilter??1008,a.texture.magFilter??1006),l=new X(Ln(a.alpha,i)),c=new kt(a.mode??0),u=new Pe(a.isMask??!1),s=new X((pt(a.texture.rotation??0,i)??0)*Vi.DEG2RAD),h=new ys(o,l,c,u,s),S=new Vt(h.calpha,"f");return new qt(t,n,a,{texture:o,alpha:l,mode:c,isMask:u,rotation:s},h,c,S,u,i)}),Se("displace",(t,n,e,i)=>{let a=e;if(a.displacementType==="noise"){let r=new ke(new Mt(...a.offset.map(f=>pt(f,i)??0))),o=new X(pt(a.scale,i)??10),l=new X(pt(a.intensity,i)??8),c=new X(pt(a.movement,i)??1),u=new kt(a.noiseType??0),s=new kt(a.voronoiStyle??0),h=new X(pt(a.smoothness,i)??.5),S=new X(pt(a.seed,i)??0),g=new X(pt(a.highCut,i)??1),T=new X(pt(a.lowCut,i)??0),d=new kt(pt(a.quality,i)??1),w=new Fs(l,c,r,s,h,S,g,T,d,o,u);return new Gs(t,n,a,{offset:r,scale:o,intensity:l,movement:c,noiseType:u,voronoiStyle:s,smoothness:h,seed:S,highCut:g,lowCut:T,quality:d},w,i)}throw new Error}),Se("cavity",(t,n,e,i)=>{let a=Le(e,i),r=new X(pt(a.ridge,i)??1),o=new X(pt(a.valley,i)??1),l=Re(a),c=new Ss(r,o,ot.normalViewRenderTarget,ot.resolution,l.alpha,l.mode,l.isMask),u=new Vt(c.calpha,"f");return new qt(t,n,e,{ridge:r,valley:o,...l},c,l.mode,u,l.isMask,i)}),Se("dust",(t,n,e,i)=>{let a=Le(e,i),r=new Yt(a.color??10323813),o=new X(a.coverage??.2),l=new X(a.softness??.2),c=new X(a.noiseStrength??.2),u=new X(a.noiseScale??1),s=Re(a),h=new bs(r,o,l,c,u,s.alpha,s.isMask),S=new Vt(h.calpha,"f");return new qt(t,n,e,{color:r,coverage:o,softness:l,noiseStrength:c,noiseScale:u,...s},h,s.mode,S,s.isMask,i)}),Se("subsurface",(t,n,e,i)=>{let a=Le(e,i),r=new Yt(a.color??16734774),o=new X(a.radius??10),l=new X(a.thickness??20),c=Re(a);return new qt(t,n,e,{color:r,radius:o,thickness:l,...c},r,c.mode,new Vt("0.0","f"),c.isMask,i)}),Se("fresnel",(t,n,e,i)=>{let a=Le(e,i),r=new Yt(a.color??16777215),o=new X(pt(a.bias,i)??.1),l=new X(pt(a.scale,i)??1),c=new X(pt(a.intensity,i)??2),u=new X(pt(a.factor,i)??1),s=Re(a),h=new Zd(r,o,l,c,u,s.alpha,s.mode,s.isMask),S=new Vt(h.calpha,"f");return new qt(t,n,e,{color:r,bias:o,scale:l,intensity:c,factor:u,...s},h,s.mode,S,s.isMask,i)}),Se("gradient",(t,n,e,i)=>{let a,r,o=Le(e,i),l=new kt(o.gradientType??0),c=new Pe(o.smooth??!1);o.colors?a=new An(o.colors.length,o.colors):(a=new An(10,new ae(0,0,0,1)),a.value[1]=new ae(1,1,1,1)),o.steps?r=new Rn(o.steps.length,o.steps):(r=new Rn(10,1),r.value[0]=0);let u=new Ae(pn(o.offset??new _t(0,0),i)),s=new Ae(pn(o.morph??new _t(0,0),i)),h=new X(pt(o.angle??0,i)),S=Re(o),g=new Es(l,c,a,r,u,s,h,S.alpha,S.isMask),T=new Vt(g.calpha,"f");return new qt(t,n,e,{gradientType:l,smooth:c,colors:a,steps:r,offset:u,morph:s,angle:h,...S},g,S.mode,T,S.isMask,i)}),Se("depth",(t,n,e,i)=>{let a,r,o=Le(e,i),l=new kt(o.gradientType??0),c=new Pe(o.smooth??!1),u=new X(pt(o.near,i)??50),s=new X(pt(o.far,i)??200),h=new X(o.isVector??1),S=new X(o.isWorldSpace??0),g=new ke(xn(o.origin,i)),T=new ke(xn(o.direction,i));o.colors?a=new An(o.colors.length,o.colors):(a=new An(2,new ae(0,0,0,1)),a.value[1]=new ae(1,1,1,1)),o.steps?r=new Rn(o.steps.length,o.steps):(r=new Rn(2,1),r.value[0]=0);let d=Re(o),w=new _s(l,c,u,s,h,S,g,T,a,r,d.alpha,d.isMask),f=new Vt(w.calpha,"f");return new qt(t,n,e,{gradientType:l,smooth:c,near:u,far:s,isVector:h,isWorldSpace:S,origin:g,direction:T,colors:a,steps:r,...d},w,d.mode,f,d.isMask,i)}),Se("normal",(t,n,e,i)=>{let a=Le(e,i),r=new ke(a.cnormal??new Mt(1,1,1)),o=Re(a),l=new gs(r,o.alpha),c=new Vt(l.calpha,"f");return new qt(t,n,e,{cnormal:r,...o},l,o.mode,c,o.isMask,i)}),Se("noise",(t,n,e,i)=>{let a=Le(e,i),r=new X(pt(a.scale,i)??1),o=new ke(xn(a.size??new Mt(100,100,100),i)),l=new X(pt(a.move,i)??1),c=new Ae(pn(a.fA??new _t(1.7,9.2),i)),u=new Ae(pn(a.fB??new _t(8.3,2.8),i)),s=new Ae(pn(a.distortion??new _t(1,1),i)),h=new hn(a.colorA),S=new hn(a.colorB),g=new hn(a.colorC),T=new hn(a.colorD),d=new kt(a.noiseType??0),w=new kt(a.voronoiStyle??0),f=new X(pt(a.highCut,i)??1),_=new X(pt(a.lowCut,i)??0),U=new X(pt(a.smoothness,i)??.5),D=new X(pt(a.seed,i)??.5),L=new kt(a.quality??1),E=Re(a),O=new Cs(r,o,l,c,u,s,h,S,g,T,E.alpha,d,E.isMask,w,f,_,U,D,L),Z=new Vt(O.calpha,"f");return new qt(t,n,e,{scale:r,size:o,move:l,fA:c,fB:u,distortion:s,colorA:h,colorB:S,colorC:g,colorD:T,noiseType:d,...E,voronoiStyle:w,highCut:f,lowCut:_,smoothness:U,seed:D,quality:L},O,E.mode,Z,E.isMask,i)}),Se("rainbow",(t,n,e,i,a)=>{let r=Le(e,i),o=new X(pt(r.filmThickness,i)??30),l=new X(pt(r.movement,i)??0),c=new ke(xn(r.wavelengths,i)),u=new X(pt(r.noiseStrength,i)??0),s=new X(pt(r.noiseScale,i)??1),h=new ke(xn(r.offset,i)),S=Re(r),g=a?.forceRainbowNoise===!0,T=g||La(r.noiseStrength),d=new Ds(o,l,c,u,s,h,S.alpha,S.isMask,T),w=new Vt(d.calpha,"f"),f=new qt(t,n,e,{filmThickness:o,movement:l,wavelengths:c,noiseStrength:u,noiseScale:s,offset:h,...S},d,S.mode,w,S.isMask,i);return f.noiseCompiledIn=T,f.noiseForced=g,f}),Se("toon",(t,n,e,i)=>{let a,r,o=Le(e,i),l=new kt(o.positioning??0);o.colors?a=new An(o.colors.length,o.colors):(a=new An(10,new ae(0,0,0,1)),a.value[1]=new ae(1,1,1,1)),o.steps?r=new Rn(o.steps.length,o.steps):(r=new Rn(10,1),r.value[0]=0);let c=new ke(xn(o.source??new Mt(0,0,0),i)),u=new Pe(o.isWorldSpace??!0),s=new X(pt(o.noiseStrength??0,i)),h=new X(pt(o.noiseScale??1,i)),S=new hn(o.shadowColor),g=new ke(xn(o.offset??new Mt(0,0,0),i)),T=Re(o),d=new Us(l,a,r,c,u,s,h,S,g,T.alpha),w=new Vt(d.calpha,"f");return new qt(t,n,e,{positioning:l,colors:a,steps:r,source:c,isWorldSpace:u,noiseStrength:s,noiseScale:h,shadowColor:S,offset:g,...T},d,T.mode,w,T.isMask,i)}),Se("outline",(t,n,e,i)=>{let a=Le(e,i),r=new Yt(a.outlineColor??16777215),o=new Yt(a.contourColor??16777215),l=new X(pt(a.outlineWidth??.1,i)),c=new X(pt(a.contourWidth??.1,i)),u=new X(pt(a.outlineThreshold??.1,i)),s=new X(pt(a.contourThreshold??.1,i)),h=new X(pt(a.outlineSmoothing??.1,i)),S=new X(pt(a.contourFrequency??.1,i)),g=new ke(xn(a.contourDirection??new Mt(0,1,0),i)),T=new Pe(a.positionalLines??!1),d=new Pe(a.compensation??!0),w=ot.normalRenderTarget,f=ot.normalRenderTargetDepth,_=ot.pixelRatioNode,U=ot.resolution,D=Re(a),L=new As(r,o,l,c,u,s,h,S,g,T,d,U,w,f,_,D.alpha),E=new Vt(L.calpha,"f");return new qt(t,n,e,{outlineColor:r,contourColor:o,outlineWidth:l,contourWidth:c,outlineThreshold:u,contourThreshold:s,outlineSmoothing:h,contourFrequency:S,contourDirection:g,positionalLines:T,compensation:d,...D},L,D.mode,E,D.isMask,i)}),Se("transmission",(t,n,e,i)=>{let a=Le(e,i),r=new X(pt(a.thickness??10,i)),o=new X(pt(a.ior??1.5,i)),l=new X(pt(a.roughness??.5,i)),c=ot.transmissionSize,u=ot.transmissionRenderTarget,s=ot.transmissionRenderTargetDepth,h=window.innerWidth,S=window.innerHeight,g=h>=S?new Ae(S/h,1):new Ae(1,h/S),T=Re(a),d=new Na(r,o,l,c,u,s,g,T.alpha),w=new Vt(d.calpha,"f");return new qt(t,n,e,{thickness:r,ior:o,roughness:l,aspectRatio:g,...T},d,T.mode,w,T.isMask,i)});var Mo=!1;Se("reflection",(t,n,e,i)=>{Mo||(Mo=!0,console.warn("[spline] The reflection material layer requires the WebGPU renderer — it renders as invisible on the classic WebGL pipeline."));let a=Le(e,i),r=new X(a.blur??0),o=new X(a.thickness??.001),l=new kt(a.steps??60),c=new X(a.stepSize??.005),u=new kt(a.tracingMode??1),s=Re(a),h=new Yt(0,0,0,1),S=new X(0),g=new zi(h,S),T=new Vt(g.calpha,"f");return new qt(t,n,e,{blur:r,thickness:o,steps:l,stepSize:c,tracingMode:u,...s},g,s.mode,T,s.isMask,i)}),Se("pattern",(t,n,e,i)=>{let a=Le(e,i),r=new kt(a.style??0),o=new kt(a.projection??0),l=new kt(["x","y","z"].indexOf(a.axis)??0),c=new X(pt(a.blending??0,i)),u=new Ae(pn(a.offset,i)),s=new hn(a.colorA),h=new hn(a.colorB),S=new Ae(pn(a.frequency??new _t(10,10),i)),g=new X(pt(a.size??.5,i)),T=new X(pt(a.variation??0,i)),d=new X(pt(a.smoothness??.5,i)),w=new X(pt(a.zigzag??0,i)),f=new X(pt(a.rotation??0,i)),_=new Ae(pn(a.vertical??new _t(0,1),i)),U=new Ae(pn(a.horizontal??new _t(0,1),i)),D=new kt(a.sides??6),L=Re(a),E=new Ps(r,o,l,c,u,s,h,S,g,T,d,w,f,_,U,D,L.alpha,L.isMask),O=new Vt(E.calpha,"f");return new qt(t,n,e,{style:r,projection:o,axis:l,blending:c,offset:u,colorA:s,colorB:h,frequency:S,size:g,variation:T,smoothness:d,zigzag:w,rotation:f,vertical:_,horizontal:U,sides:D,...L},E,L.mode,O,L.isMask,i)}),Se("vertexColor",(t,n,e,i)=>{let a=Re(Le(e,i)),r=new Is(a.alpha),o=new Vt(r.calpha,"f");return new qt(t,n,e,{...a},r,a.mode,o,a.isMask,i)}),Ec({createRootMaterial:(t,n)=>new Ws(t,n),createSharedMaterial:(t,n,e)=>new af(t,n,e)}),bc((t,n)=>t?((e="medium")=>{if(Cn===e)return!1;Cn=e;let i=(o=>{switch(o){case"low":return 8;case"medium":default:return 16;case"high":return 32}})(e);ft.shadowmap_pars_fragment=(o=>`

// PCSS implementation based on:
// https://www.gamedev.net/articles/programming/graphics/contact-hardening-soft-shadows-made-fast-r4906/
// NOTE: This number affects how big the shadow blur can
// possibly get. Bigger number == bigger blur, but less precise results

const float  gPenumbraFilterSize = 80.0;
// Blocker search at half the PCF budget (min 4): the average-blocker-depth
// estimate feeds the squared/clamped penumbra term, which tolerates far
// more estimator variance than the visible PCF edge — and the per-frame
// vogel rotation integrates the residual under TAA. The reduced count is
// ALSO the vogelDiskSample count in computePenumbra so the sparser spiral
// still spans the full search radius (classic N with i < N/2 would only
// cover the inner sqrt(1/2) of the disk and miss far blockers). Mirrors
// the WebGPU filter's split (splinePCSS.ts blockerSampleCount).
const int   gPenumbraSamples = ${Math.max(4,o>>1)};
const int gShadowSamples = ${o};
const float gShadowSamplesRpc = 1.0f / float(gShadowSamples);

#ifdef USE_SHADOWMAP
    #if NUM_DIR_LIGHT_SHADOWS > 0

        uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
        varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

        struct DirectionalLightShadow {
            // Field order must match three r185's stock struct
            // (shadowmap_pars_vertex) or the uniform layout differs between the
            // vertex and fragment stages. shadowIntensity was added in r185.
            float shadowIntensity;
            float shadowBias;
            float shadowNormalBias;
            float shadowRadius;
            vec2 shadowMapSize;
        };

        uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

    #endif

    #if NUM_SPOT_LIGHT_SHADOWS > 0

        uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
        varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_SHADOWS ];

        struct SpotLightShadow {
            // Field order must match three r185's stock struct
            // (shadowmap_pars_vertex) or the uniform layout differs between the
            // vertex and fragment stages. shadowIntensity was added in r185.
            float shadowIntensity;
            float shadowBias;
            float shadowNormalBias;
            float shadowRadius;
            vec2 shadowMapSize;
        };

        uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

    #endif

    #if NUM_POINT_LIGHT_SHADOWS > 0

        // r185 renders point-light shadows into a cube render target with a
        // CubeDepthTexture (WebGLShadowMap always uses WebGLCubeRenderTarget
        // for point lights), so the map binds as a cube sampler — the old
        // 2D cube-atlas (cubeToUV) layout no longer exists. BasicShadowMap
        // leaves compareFunction null, so raw depth reads work.
        uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
        varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

        struct PointLightShadow {
            // Field order must match three r185's stock struct.
            float shadowIntensity;
            float shadowBias;
            float shadowNormalBias;
            float shadowRadius;
            vec2 shadowMapSize;
            float shadowCameraNear;
            float shadowCameraFar;
        };

        uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

    #endif

    /*
    #if NUM_RECT_AREA_LIGHTS > 0

        // TODO (abelnation): create uniforms for area light shadows

    #endif
    */

${$s}

float computePenumbra(int index, sampler2D shadowMap, float temporalAngle, float texelSize, vec2 uv, float compare, float texelScalar, float shadowRadius, vec2 dzduv)
{
    float penumbra = 1.0;
    float blockerDepthAvg = 0.0;
    float blockerCount = 0.0;

    #pragma unroll_loop_start
    for(int i = 0; i < gPenumbraSamples; i ++)
    {
        vec2 offset = (vogelDiskSample(i, gPenumbraSamples, temporalAngle) * texelSize) * texelScalar;
        float depth = texture2D( shadowMap, uv + offset ).r;

        if(depth < compare + receiverPlaneAdjust(dzduv, offset) + 0.0001)
        {
            blockerDepthAvg += depth;
            blockerCount++;
        }
    }
    #pragma unroll_loop_end

    if (blockerCount > 0.0)
    {
        blockerDepthAvg /= blockerCount;

        
        penumbra = (compare - blockerDepthAvg) / (blockerDepthAvg);
        penumbra *= penumbra;
        penumbra *= 200.0 * penumbraSize[min(index, ${Zn} - 1)]; // Magic number that affects how quickly the penumbra grows

        return clamp(penumbra, 0.00, 1.0);
    }
    return 0.0;
}

float vogelShadow(int index, sampler2D shadowMap, vec2 uv, float texelSize, float compare, float shadowRadius, vec2 dzduv)
{
    float shadow         = 0.0f;

    // NOTE: When using TAA, we should use screen space interleaved gradient noise
    vec2 halton = haltonSequence[frameIndex];
    float temporalOffset = getNoiseInterleavedGradient(gl_FragCoord.xy + halton);
    float temporalAngle  = temporalOffset * PI2;

    float texelScalar = (gPenumbraFilterSize) / (texelSize * 1024.);
    float penumbra = computePenumbra(index, shadowMap, temporalAngle, texelSize, uv, compare, texelScalar, shadowRadius, dzduv);
    if (penumbra == -1.0) {
        return 1.0;
    }

    #pragma unroll_loop_start
    for (int i = 0; i < gShadowSamples; i++)
    {
        vec2 vogelSample =  vogelDiskSample(i, gShadowSamples, temporalAngle) * texelSize;
        // Overall blurring offset
        vec2 offset = vogelSample * (shadowRadius * 2.);

        // Penumbra offset
        offset += vogelSample * (penumbra * texelScalar);

        shadow += step( compare + receiverPlaneAdjust(dzduv, offset), texture2D( shadowMap, uv + offset ).r );
    }
    #pragma unroll_loop_end

    return shadow * gShadowSamplesRpc;
}


    float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {

        // r185: shadow maps are DepthTextures bound without compare mode
        // (BasicShadowMap), so depth is read directly from .r rather than from
        // an RGBA-packed encoding.
        return step( compare, texture2D( depths, uv ).r );

    }

    float textureCubeCompare( samplerCube depths, vec3 dir, float compare ) {

        float depth = textureCube( depths, dir ).r;

        #ifdef USE_REVERSED_DEPTH_BUFFER

            depth = 1.0 - depth;

        #endif

        return step( compare, depth );

    }

    vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {

        return unpackRGBATo2Half( texture2D( shadow, uv ) );

    }

    float VSMShadow (sampler2D shadow, vec2 uv, float compare ){

        float occlusion = 1.0;

        vec2 distribution = texture2DDistribution( shadow, uv );

        float hard_shadow = step( compare , distribution.x ); // Hard Shadow

        if (hard_shadow != 1.0 ) {

            float distance = compare - distribution.x ;
            float variance = max( 0.00000, distribution.y * distribution.y );
            float softness_probability = variance / (variance + distance * distance ); // Chebeyshevs inequality
            softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 ); // 0.3 reduces light bleed
            occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );

        }
        return occlusion;

    }

    float getShadow( int i, sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

        float shadow = 1.0;

        shadowCoord.xyz /= shadowCoord.w;
        shadowCoord.z += shadowBias;

        // Receiver-plane depth gradient — derivatives taken BEFORE the
        // frustum branch (well-defined across the quad) of the projected
        // coord, so the vogel taps can slope-correct their compares.
        vec2 dzduv = receiverPlaneDepthBias( dFdx( shadowCoord.xyz ), dFdy( shadowCoord.xyz ) );

        // if ( something && something ) breaks ATI OpenGL shader compiler
        // if ( all( something, something ) ) using this instead

        bvec4 inFrustumVec = bvec4 ( shadowCoord.x >= 0.0, shadowCoord.x <= 1.0, shadowCoord.y >= 0.0, shadowCoord.y <= 1.0 );
        bool inFrustum = all( inFrustumVec );

        bvec2 frustumTestVec = bvec2( inFrustum, shadowCoord.z <= 1.0 );

        bool frustumTest = all( frustumTestVec );

        if ( frustumTest ) {

        // SHADOWMAP_TYPE_BASIC included: on r185 the renderer must use
        // BasicShadowMap (PCFShadowMap binds the depth texture as a
        // sampler2DShadow with hardware compare, which this custom PCSS
        // sampling can't read from), so BASIC is the define our PCSS path
        // now runs under.
        #if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC )

            vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
            return vogelShadow(i, shadowMap, shadowCoord.xy, texelSize.x, shadowCoord.z, shadowRadius, dzduv );

        #elif defined( SHADOWMAP_TYPE_PCF_SOFT )

            vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
            float dx = texelSize.x;
            float dy = texelSize.y;

            vec2 uv = shadowCoord.xy;
            vec2 f = fract( uv * shadowMapSize + 0.5 );
            uv -= f * texelSize;

            shadow = (
                texture2DCompare( shadowMap, uv, shadowCoord.z ) +
                texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
                texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
                texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
                mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
                     texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
                     f.x ) +
                mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
                     texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
                     f.x ) +
                mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
                     texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
                     f.y ) +
                mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
                     texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
                     f.y ) +
                mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
                          texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
                          f.x ),
                     mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
                          texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
                          f.x ),
                     f.y )
            ) * ( 1.0 / 9.0 );

        #elif defined( SHADOWMAP_TYPE_VSM )

            shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );

        #else // no percentage-closer filtering:

            shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );

        #endif

        }

        return shadow;

    }

    float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {

        float shadow = 1.0;
        // Offset magnitude matches the pre-r185 2D cube-atlas texel size so the
        // blur radius is visually unchanged.
        vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );

        // for point lights, the uniform @vShadowCoord is re-purposed to hold
        // the vector from the light to the world-space position of the fragment.
        vec3 lightToPosition = shadowCoord.xyz;

        // r185 cube shadow maps store perspective depth along the sampled
        // face's view axis (not radial distance): view-space depth is the
        // largest component of the light-to-fragment vector.
        vec3 absVec = abs( lightToPosition );
        float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );

        if ( viewSpaceZ - shadowCameraFar > 0.0 || viewSpaceZ - shadowCameraNear < 0.0 ) {

            return shadow;

        }

        // viewZ to perspective depth
        float compare = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
        compare += shadowBias;

        // bd3D = base direction 3D
        vec3 bd3D = normalize( lightToPosition );

        vec2 halton = haltonSequence[frameIndex];
        float temporalOffset = getNoiseInterleavedGradient(gl_FragCoord.xy + halton);
        float temporalAngle  = temporalOffset * PI2;

        #if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_VSM ) || defined( SHADOWMAP_TYPE_BASIC )
            for (int i = 0; i < gShadowSamples; i++) {
                vec2 vogelSample = vogelDiskSample(i, gShadowSamples, temporalAngle) * texelSize;

                // Overall blurring offset
                vec3 offset = vec3(vogelSample.x, vogelSample.y, -vogelSample.x) * (shadowRadius + 5.);

                // NOTE: Removed for now
                // Penumbra offset
                //offset += vec3(vogelSample.x, vogelSample.y, vogelSample.y)  * (penumbra * gPenumbraFilterSize);

                shadow += textureCubeCompare( shadowMap, bd3D + offset, compare );

            }
            return shadow * gShadowSamplesRpc;

        #elif defined( SHADOWMAP_TYPE_PCF_SOFT )
            for (int i = 0; i < 16; i++) {
                vec2 vogelSample = vogelDiskSample(i, gShadowSamples, temporalAngle) * texelSize;

                // Overall blurring offset
                vec3 offset = vec3(vogelSample.x, vogelSample.y, -vogelSample.x) * (shadowRadius + 5.);

                shadow += textureCubeCompare( shadowMap, bd3D + offset, compare );

            }
            return shadow * (1.0 / 16.0);
        #else // no percentage-closer filtering

            return textureCubeCompare( shadowMap, bd3D, compare );

        #endif

    }

#endif
`)(i);let a=To.slice();a=a.replace("getShadow( spotShadowMap[ i ]",`getShadow( UNROLLED_LOOP_INDEX + ${Mc}, spotShadowMap[ i ]`),a=a.replace("getShadow( directionalShadowMap[ i ]","getShadow( UNROLLED_LOOP_INDEX, directionalShadowMap[ i ]"),ft.lights_fragment_begin=a;let r=bo.slice();return r=r.replaceAll("getShadow(","getShadow( UNROLLED_LOOP_INDEX, "),ft.shadowmask_pars_fragment=r,!0})(n):(()=>{if(Cn===null||Cn==="off"){let e=Cn===null;return Cn="off",e&&(ft.shadowmap_pars_fragment=wo()),!1}return Cn="off",ft.shadowmap_pars_fragment=wo(),ft.lights_fragment_begin=To,ft.shadowmask_pars_fragment=bo,!0})()),yc(()=>{let t=new Uc;return t.depthWrite=!1,t.opacity=.5,t.onBeforeCompile=n=>{n.fragmentShader=`layout(location = 1) out vec4 gVelocity;
`+n.fragmentShader.replace("void main() {",`void main() {
	gVelocity = vec4(0.0);`)},t});var js=`
vec3 normal = (normalize(vNormal)).rgb;

float contrastDepth = (gl_FragCoord.z - 0.5) * depthContrast + 0.5;

vec3 resultColor = mix(mix(vColor, normal, 0.2), vec3(contrastDepth), 0.4);
`,qs=`
vec3 nv = normalize(vNormalView);
if (!gl_FrontFacing) nv = -nv;
`,pf=`
uniform float depthContrast;
varying vec3 vNormal;
varying vec3 vNormalView;
flat in vec3 vColor;
void main()
{
${qs}
gl_FragColor = vec4(nv, vColor.r);
}
`,hf=`
layout(location = 1) out vec4 gViewNormal;
uniform float depthContrast;
varying vec3 vNormal;
varying vec3 vNormalView;
flat in vec3 vColor;
void main()
{
${js}
gl_FragColor = vec4(resultColor, vColor.r);

${qs}
gViewNormal = vec4(nv, vColor.r);
}
`,Ys={value:1},Oa=t=>new _e({vertexShader:`
attribute vec3 randomColor;
varying vec3 vNormal;
varying vec3 vNormalView;
flat out vec3 vColor;
#include <skinning_pars_vertex>
#include <morphtarget_pars_vertex>

void main()
{
#include <beginnormal_vertex>
#include <morphnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
vec3 transformed = vec3(position);
#include <morphtarget_vertex>
#include <skinning_vertex>





vec4 localPosition = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
localPosition = instanceMatrix * localPosition;
objectNormal = mat3(instanceMatrix) * objectNormal;
#endif

vNormal = normal;
vNormalView = normalMatrix * objectNormal;
vColor = randomColor;
gl_Position = projectionMatrix * (modelViewMatrix * localPosition);
}
`,fragmentShader:t,uniforms:{depthContrast:Ys}}),mf=Oa(`
uniform float depthContrast;
varying vec3 vNormal;
varying vec3 vNormalView;
flat in vec3 vColor;
void main()
{
${js}
gl_FragColor = vec4(resultColor, vColor.r);
}
`),vf=Oa(pf),gf=Oa(hf),yo=`float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

	if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {

		return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );

	}

	return 1.0;

}`,Co=/float getDistanceAttenuation\([^)]*\)\s*\{[\s\S]*?\n\}/,ya=class extends _e{constructor(){super({name:"PassthroughMaterial",uniforms:{inputBuffer:new st(null)},blending:wn,depthWrite:!1,depthTest:!1,vertexShader:`#define GLSLIFY 1
varying vec2 vUv;void main(){gl_Position=vec4(position.xy,1.0,1.0);vUv=position.xy*0.5+0.5;}`,fragmentShader:`#define GLSLIFY 1
layout(location=1)out vec4 gVelocity;varying vec2 vUv;uniform sampler2D inputBuffer;void main(){gl_FragColor=texture2D(inputBuffer,vUv);gVelocity=vec4(0.0);}`})}set inputBuffer(t){this.uniforms.inputBuffer.value=t}},_f=class extends mi{constructor(){super("TAAResolvePass"),this.MRTCompatible=!0,this.needsSwap=!1,this.passThroughMaterial=new ya,this.resolutionVector=new _t,this.resolveMaterial=new _e({name:"TAAResolveMaterial",uniforms:{inputBuffer:new st(null),historyBuffer:new st(null),velocityBuffer:new st(null),depthBuffer:new st(null),resolution:new st(new _t)},blending:wn,depthWrite:!1,depthTest:!1,vertexShader:`#define GLSLIFY 1
varying vec2 vUv;varying vec2 vTexCoords[9];uniform vec2 resolution;void main(){vUv=position.xy*0.5+0.5;vec2 texelSize=vec2(1.0)/resolution;vTexCoords[0]=vUv+vec2(-texelSize.x,-texelSize.y);vTexCoords[1]=vUv+vec2(0.0,-texelSize.y);vTexCoords[2]=vUv+vec2(texelSize.x,-texelSize.y);vTexCoords[3]=vUv+vec2(-texelSize.x,0.0);vTexCoords[4]=vUv+vec2(0.0,0.0);vTexCoords[5]=vUv+vec2(texelSize.x,0.0);vTexCoords[6]=vUv+vec2(-texelSize.x,texelSize.y);vTexCoords[7]=vUv+vec2(0.0,texelSize.y);vTexCoords[8]=vUv+vec2(texelSize.x,texelSize.y);gl_Position=vec4(position.xy,1.0,1.0);}`,fragmentShader:`#define GLSLIFY 1
#include <common>
varying vec2 vUv;varying vec2 vTexCoords[9];uniform sampler2D inputBuffer;uniform sampler2D historyBuffer;uniform sampler2D velocityBuffer;uniform sampler2D depthBuffer;uniform vec2 resolution;
#define USE_YCOCG
#define USE_CATMULL_ROM
const float feedback_min=0.5;const float feedback_max=0.95;vec3 RGB_YCoCg(vec3 c){return vec3(c.x/4.0+c.y/2.0+c.z/4.0,c.x/2.0-c.z/2.0,-c.x/4.0+c.y/2.0-c.z/4.0);}vec3 YCoCg_RGB(vec3 c){return clamp(vec3(c.x+c.y-c.z,c.x+c.z,c.x-c.y-c.z),vec3(0.0),vec3(1.0));}vec4 sample_color(sampler2D tex,vec2 uv){
#ifdef USE_YCOCG
vec4 c=texture(tex,uv);return vec4(RGB_YCoCg(c.rgb),c.a);
#else
return texture(tex,uv);
#endif
}vec4 sample_catmull_rom(sampler2D tex,vec2 uv,vec2 texSize){vec2 samplePos=uv*texSize;vec2 texPos1=floor(samplePos-0.5)+0.5;vec2 f=samplePos-texPos1;vec2 w0=f*(-0.5+f*(1.0-0.5*f));vec2 w1=1.0+f*f*(-2.5+1.5*f);vec2 w2=f*(0.5+f*(2.0-1.5*f));vec2 w3=f*f*(-0.5+0.5*f);vec2 w12=w1+w2;vec2 offset12=w2/(w1+w2);vec2 texPos0=texPos1-1.0;vec2 texPos3=texPos1+2.0;vec2 texPos12=texPos1+offset12;texPos0/=texSize;texPos3/=texSize;texPos12/=texSize;vec4 result=vec4(0.0);result+=texture2D(tex,vec2(texPos12.x,texPos0.y))*w12.x*w0.y;result+=texture2D(tex,vec2(texPos0.x,texPos12.y))*w0.x*w12.y;result+=texture2D(tex,vec2(texPos12.x,texPos12.y))*w12.x*w12.y;result+=texture2D(tex,vec2(texPos3.x,texPos12.y))*w3.x*w12.y;result+=texture2D(tex,vec2(texPos12.x,texPos3.y))*w12.x*w3.y;return result;}vec3 choose_motion_vector(){
#ifdef CHOOSE_LONGEST_MOTION_VECTOR
float longest=-1.0;vec3 v_choose=vec3(-1.0);for(int i=0;i<9;i++){vec3 v=texture2D(velocityBuffer,vTexCoords[i]).rgb;float l=length(v.xy);if(l>longest){longest=l;v_choose=v;}}return v_choose;
#else
float closest_depth=1000.0;vec2 closest_uv_offset=vec2(0.0);for(int i=0;i<9;i++){float neighbor_depth=texture2D(depthBuffer,vTexCoords[i]).r;if(neighbor_depth<closest_depth){closest_uv_offset=vTexCoords[i];closest_depth=neighbor_depth;}}return texture2D(velocityBuffer,closest_uv_offset).rgb;
#endif
}vec4 clipAabb(vec3 aabb_min,vec3 aabb_max,vec4 avg,vec4 input_texel){const float FLT_EPS=0.00000001;vec3 p_clip=0.5*(aabb_max+aabb_min);vec3 e_clip=0.5*(aabb_max-aabb_min)+FLT_EPS;vec4 v_clip=input_texel-vec4(p_clip,avg.w);vec3 v_unit=v_clip.xyz/e_clip;vec3 a_unit=abs(v_unit);float ma_unit=max(a_unit.x,max(a_unit.y,a_unit.z));if(ma_unit>1.0){return vec4(p_clip,avg.w)+v_clip/ma_unit;}else{return input_texel;}}vec3 clip_aabb_variance(in vec3 cOld,in vec3 cNew,in vec3 centre,in vec3 halfSize){if(all(lessThanEqual(abs(cOld-centre),halfSize))){return cOld;}vec3 dir=(cNew-cOld);vec3 near=centre-sign(dir)*halfSize;vec3 tAll=(near-cOld)/dir;float t=0.0001;for(int i=0;i<3;i++){if(tAll[i]>=0.0&&tAll[i]<t){t=tAll[i];}}if(t>=0.0001){return cOld;}return cOld+dir*t;}void main(){vec3 v=choose_motion_vector();vec2 velocity=v.rg;vec2 previousPixelPos=vUv-velocity;vec4 currentColor=sample_color(inputBuffer,vUv);
#ifdef USE_CATMULL_ROM
vec4 previousColor=sample_catmull_rom(historyBuffer,previousPixelPos,resolution);
#else
vec4 previousColor=sample_color(historyBuffer,previousPixelPos);
#endif
#ifdef USE_YCOCG
previousColor=vec4(RGB_YCoCg(previousColor.rgb),previousColor.a);
#endif
vec4 ctl=sample_color(inputBuffer,vTexCoords[0]);vec4 ctc=sample_color(inputBuffer,vTexCoords[1]);vec4 ctr=sample_color(inputBuffer,vTexCoords[2]);vec4 cml=sample_color(inputBuffer,vTexCoords[3]);vec4 cmc=sample_color(inputBuffer,vTexCoords[4]);vec4 cmr=sample_color(inputBuffer,vTexCoords[5]);vec4 cbl=sample_color(inputBuffer,vTexCoords[6]);vec4 cbc=sample_color(inputBuffer,vTexCoords[7]);vec4 cbr=sample_color(inputBuffer,vTexCoords[8]);vec4 cmin=min(ctl,min(ctc,min(ctr,min(cml,min(cmc,min(cmr,min(cbl,min(cbc,cbr))))))));vec4 cmax=max(ctl,max(ctc,max(ctr,max(cml,max(cmc,max(cmr,max(cbl,max(cbc,cbr))))))));vec4 cavg=(ctl+ctc+ctr+cml+cmc+cmr+cbl+cbc+cbr)/9.0;vec4 cmin5=min(ctc,min(cml,min(cmc,min(cmr,cbc))));vec4 cmax5=max(ctc,max(cml,max(cmc,max(cmr,cbc))));vec4 cavg5=(ctc+cml+cmc+cmr+cbc)/5.0;cmin=0.5*(cmin+cmin5);cmax=0.5*(cmax+cmax5);cavg=0.5*(cavg+cavg5);
#ifdef USE_YCOCG
vec2 chroma_extent=vec2(0.25*0.5*(cmax.r-cmin.r));vec2 chroma_center=currentColor.gb;cmin.yz=chroma_center-chroma_extent;cmax.yz=chroma_center+chroma_extent;cavg.yz=chroma_center;
#endif
vec4 previousColorClipped=clamp(previousColor,cmin,cmax);
#ifdef LUMINANCE_DIFFERENCES
#ifdef USE_YCOCG
float lum0=currentColor.r;float lum1=previousColorClipped.r;
#else
float lum0=luminance(currentColor.rgb);float lum1=luminance(previousColorClipped.rgb);
#endif
float unbiased_diff=abs(lum0-lum1)/max(lum0,max(lum1,0.2));float unbiased_weight=1.0-unbiased_diff;float unbiased_weight_sqr=unbiased_weight*unbiased_weight;float k_feedback=mix(feedback_min,feedback_max,unbiased_weight_sqr);vec4 result=mix(currentColor,previousColorClipped,vec4(k_feedback));
#else
const float alpha=0.1;vec4 result=mix(currentColor,previousColorClipped,1.0-alpha);
#endif
#ifdef USE_YCOCG
gl_FragColor=vec4(YCoCg_RGB(result.rgb).rgb,result.a);
#else
gl_FragColor=result;
#endif
}`}),this.historyRenderTarget=new le(1024,1024,{minFilter:jt,stencilBuffer:!1,depthBuffer:!1}),this.historyRenderTarget.texture.name="TAA.History",this.resultRenderTarget=new le(1024,1024,{minFilter:jt,stencilBuffer:!1,depthBuffer:!1}),this.resultRenderTarget.texture.name="TAA.Output"}setSize(t,n){this.historyRenderTarget.setSize(t,n),this.resultRenderTarget.setSize(t,n)}render(t,n){this.fullscreenMaterial=this.resolveMaterial,this.resolveMaterial.uniforms.inputBuffer.value=n.textures[0],this.resolveMaterial.uniforms.velocityBuffer.value=n.textures[1],this.resolveMaterial.uniforms.depthBuffer.value=n.depthTexture,this.resolveMaterial.uniforms.historyBuffer.value=this.historyRenderTarget.texture,this.resolveMaterial.uniforms.resolution.value.set(n.width,n.height),t.setRenderTarget(this.resultRenderTarget),t.render(this.scene,this.camera),this.fullscreenMaterial=this.passThroughMaterial,this.passThroughMaterial.inputBuffer=this.resultRenderTarget.texture,t.setRenderTarget(this.historyRenderTarget),t.render(this.scene,this.camera);let e=this.renderToScreen?null:n;this.fullscreenMaterial=this.passThroughMaterial,this.passThroughMaterial.inputBuffer=this.resultRenderTarget.texture,t.setRenderTarget(e),t.render(this.scene,this.camera)}dispose(){super.dispose(),this.resultRenderTarget.dispose(),this.historyRenderTarget.dispose(),this.resolveMaterial.dispose(),this.passThroughMaterial.dispose()}},xf=class extends mi{constructor(t,n,e){super("TransmissionPass",void 0,n),this.MRTCompatible=!0,this.depthPass=new Wr(t,n,{renderTarget:e.transmissionDepthTarget}),this.passThroughMaterial=new ya,this.splineScene=t,this.needsSwap=!1}updatePasses(t){this.passThroughMaterial.dispose(),this.passThroughMaterial=new ya,this.depthPass.dispose(),this.depthPass=new Wr(this.splineScene,this.camera,{renderTarget:t.transmissionDepthTarget})}setCamera(t){this.camera=t}setScene(t){this.splineScene=t}render(t,n,e){let i=this.camera.layers.mask,a=t;a.setRenderTarget(a.transmissionRenderTarget),this.fullscreenMaterial=this.passThroughMaterial,this.passThroughMaterial.inputBuffer=n.textures[0],a.clear(),a.render(this.scene,this.camera),a.shadowMap.needsUpdate=!1,a.shadowMap.autoUpdate=!1,this.camera.layers.disable(3),this.depthPass.render(t,n,e);let r=this.renderToScreen?null:n;this.camera.layers.set(3),t.setRenderTarget(r),t.render(this.splineScene,this.camera),this.camera.layers.mask=i}dispose(){super.dispose(),this.depthPass?.renderPass.dispose(),this.depthPass.dispose(),this.passThroughMaterial.dispose(),this.depthPass=void 0,this.passThroughMaterial=void 0,this.splineScene=void 0,this.scene=void 0,this.camera=void 0}},Ro=new No,Sf=new _e({transparent:!0,vertexShader:`
        void main() {
            gl_Position = vec4(0.0);
        }
    `,fragmentShader:`
        layout(location = 1) out vec4 gVelocity;

        void main() {
            gl_FragColor = vec4(0.0);
			gVelocity = vec4(0.0);
        }
    `}),Ca=class extends mi{constructor(t,n,e){super("OpaquePass",n??Ro,e),this.MRTCompatible=!0,this.originalMaterials=[],this.hasTransmissionPass=!1,this.clear=!0,this.clearColorOnly=!1,this.clearDepth=!1,this.needsSwap=!1,this.MRTCompatible=t}setCamera(t){this.camera=t}setScene(t){this.scene=t??Ro}getScene(){return this.scene}render(t,n){this.camera.layers.enable(3),this.hasTransmissionPass&&(this.originalMaterials.length=0,this.scene.traverse(i=>{i.layers.isEnabled(3)&&i instanceof pl&&(this.originalMaterials.push([i,i.material]),i.material=Sf)})),t.manageShadowUpdates!==!0&&(t.shadowMap.autoUpdate=!0),this.camera.layers.enable(8),this.camera.layers.enable(4);let e=this.renderToScreen?null:n;t.setRenderTarget(e),this.clearColorOnly&&t.clear(!0,!1,!0),this.clear&&t.clear(),t.render(this.scene,this.camera),this.clearDepth&&t.clear(!1,!0,!1),this.hasTransmissionPass&&this.originalMaterials.forEach(i=>{i[0].material=i[1]})}dispose(){super.dispose(),this.originalMaterials.length=0,this.scene=void 0,this.camera=void 0}},Tf=class{constructor(t,{depthBuffer:n=!0,stencilBuffer:e=!1,multisampling:i=0,frameBufferType:a=0}={}){this.renderer=t,this.helperStartIndex=0,this.copyPass=new va,this.depthTexture=null,this.timer=new Wc,this._width=1,this._height=1,this.passes=[],this.helperPasses=[],this.autoRenderToScreen=!0,this.inputBuffer=this.createBuffer(n,e,a,i,!0,"input buffer mrt"),this.inputBufferSingle=this.createBuffer(n,e,a,i,!1," input buffer single"),this.inputBufferSingle.texture.dispose(),this.inputBufferSingle.depthTexture.dispose(),this.inputBufferSingle.texture=this.inputBuffer.textures[0],this.inputBufferSingle.depthTexture=this.inputBuffer.depthTexture,this.outputBuffer=this.inputBuffer.clone(),this.outputBuffer.name="output buffer mrt",this.outputBufferSingle=this.createBuffer(n,e,a,i,!1,"output buffer single"),this.outputBufferSingle.texture.dispose(),this.outputBufferSingle.depthTexture.dispose(),this.outputBufferSingle.texture=this.outputBuffer.textures[0],this.outputBufferSingle.depthTexture=this.outputBuffer.depthTexture,this.setRenderer(t)}get multisampling(){return this.inputBuffer.samples||0}set multisampling(t){let n=this.inputBuffer,e=this.multisampling;e>0&&t>0?(this.inputBuffer.samples=t,this.outputBuffer.samples=t,this.inputBuffer.dispose(),this.outputBuffer.dispose()):e!==t&&(this.inputBuffer.dispose(),this.outputBuffer.dispose(),console.log("creating new input buffer"),this.inputBuffer=this.createBuffer(n.depthBuffer,n.stencilBuffer,n.texture.type,t,!0,"new input buffer"),this.inputBuffer.depthTexture=this.depthTexture,this.outputBuffer=this.inputBuffer.clone())}getTimer(){return this.timer}getRenderer(){return this.renderer}setRenderer(t){if(this.renderer=t,t!==null){let n=t.getSize(new _t),e=t.getContext().getContextAttributes()?.alpha??!1,i=this.inputBuffer.textures[0].type;i===an&&t.outputColorSpace===tn&&(this.inputBuffer.textures[0].colorSpace=tn,this.outputBuffer.textures[0].colorSpace=tn,this.inputBuffer.dispose(),this.outputBuffer.dispose()),t.autoClear=!1,this.setSize(n.width,n.height,!1);for(let a of this.passes)a.initialize(t,e,i)}}replaceRenderer(t,n=!0){let e=this.renderer,i=e.domElement.parentNode;return this.setRenderer(t),n&&i!==null&&(i.removeChild(e.domElement),i.appendChild(t.domElement)),e}createDepthTexture(){let t=this.depthTexture=new vn(this._width,this._height);return this.inputBuffer.depthTexture=t,this.inputBuffer.stencilBuffer?(t.format=kn,t.type=di):t.type=Dn,t}deleteDepthTexture(){if(this.depthTexture!==null){this.depthTexture.dispose(),this.depthTexture=null,this.inputBuffer.depthTexture=null,this.inputBuffer.dispose();for(let t of this.passes)t.setDepthTexture(null)}}createBuffer(t,n,e,i,a,r){let o,l=this.renderer,c=l===null?new _t:l.getDrawingBufferSize(new _t),u={minFilter:jt,magFilter:jt,wrapS:De,wrapT:De,stencilBuffer:n,depthBuffer:t};i>0?(o=new le(c.width,c.height,u),o.samples=i):(a?(o=new le(c.width,c.height,{...u,count:2}),o.textures[1].type=Ye):o=new le(c.width,c.height,u),o.depthTexture=new vn(2048,2048),o.depthTexture.type=ze);let s=o.textures.length>1;return e===an&&l!==null&&l.outputColorSpace===tn&&(s?o.textures.forEach(h=>h.colorSpace=tn):o.texture.colorSpace=tn),s?o.textures.forEach((h,S)=>{h.name=`EffectComposer.Buffer ${a} ${S}`,h.generateMipmaps=!1}):(o.texture.name=`EffectComposer.Buffer ${a}`,o.texture.generateMipmaps=!1),o.name=r,o}addPass(t,n){let e,i=this.passes,a=this.renderer,r=a.getDrawingBufferSize(new _t),o=a.getContext().getContextAttributes()?.alpha??!1;if(t.MRTCompatible&&(e=this.inputBuffer.textures[0].type),t.MRTCompatible||(e=this.inputBuffer.texture.type),t.setRenderer(a),t.setSize(r.width,r.height),t.initialize(a,o,e),this.autoRenderToScreen&&(i.length>0&&(i[i.length-1].renderToScreen=!1),t.renderToScreen&&(this.autoRenderToScreen=!1)),n!==void 0?i.splice(n,0,t):i.push(t),this.autoRenderToScreen&&(i[i.length-1].renderToScreen=!0),t.needsDepthTexture||this.depthTexture!==null)if(this.depthTexture===null){let l=this.createDepthTexture();for(t of i)t.setDepthTexture(l)}else t.setDepthTexture(this.depthTexture)}setHelperStartIndex(t){this.helperStartIndex=t}removePass(t){let n=this.passes,e=n.indexOf(t);if(e!==-1&&n.splice(e,1).length>0){if(this.depthTexture!==null){let i=(a,r)=>a||r.needsDepthTexture;n.reduce(i,!1)||t.getDepthTexture()===this.depthTexture&&t.setDepthTexture(null)}this.autoRenderToScreen&&e===n.length&&(t.renderToScreen=!1,n.length>0&&(n[n.length-1].renderToScreen=!0))}}removeAllPasses(){let t=this.passes;t.length>0&&(this.autoRenderToScreen&&(t[t.length-1].renderToScreen=!1),this.passes=[])}render(t){let n,e,i,a,r=this.renderer,o=this.copyPass,l=this.inputBuffer,c=this.outputBuffer,u=this.inputBufferSingle,s=this.outputBufferSingle,h=!1;t===void 0&&(t=this.timer.update().getDelta());for(let S of this.passes)S.enabled&&(S.MRTCompatible?S.render(r,l,c,t,h):S.render(r,u,s,t,h),S.needsSwap&&(h&&(o.renderToScreen=S.renderToScreen,n=r.getContext(),e=r.state.buffers.stencil,e.setFunc(n.NOTEQUAL,1,4294967295),o.render(r,l,c,t,h),e.setFunc(n.EQUAL,1,4294967295)),i=l,a=u,l=c,u=s,c=i,s=a),S instanceof $c?h=!0:S instanceof Xc&&(h=!1))}setSize(t,n,e){let i=this.renderer;if(this._width=t,this._height=n,t===void 0||n===void 0){let r=i.getSize(new _t);t=r.width,n=r.height}i.setSize(t,n,e);let a=i.getDrawingBufferSize(new _t);this.inputBuffer.setSize(a.width,a.height),this.outputBuffer.setSize(a.width,a.height),this.inputBufferSingle.setSize(a.width,a.height),this.outputBufferSingle.setSize(a.width,a.height);for(let r of this.passes)r.setSize(a.width,a.height)}reset(){let t=this.timer.isAutoResetEnabled();this.dispose(),this.autoRenderToScreen=!0,this.timer.setAutoResetEnabled(t)}dispose(){for(let t of this.passes)t.dispose();this.passes=[],this.inputBuffer!==null&&this.inputBuffer.dispose(),this.outputBuffer!==null&&this.outputBuffer.dispose(),this.inputBufferSingle!==null&&this.inputBufferSingle.dispose(),this.outputBufferSingle!==null&&this.outputBufferSingle.dispose(),this.deleteDepthTexture(),this.copyPass.dispose(),this.timer.dispose()}},bf=new _e({name:"CombineMaterial",uniforms:{inputBufferA:new st(null),inputBufferB:new st(null)},blending:wn,depthWrite:!1,depthTest:!1,vertexShader:`
varying vec2 vUv;
void main() {
    gl_Position = vec4(position.xy, 1.0, 1.0);
    vUv = position.xy * 0.5 + 0.5;
}
`,fragmentShader:`
    varying vec2 vUv;
    uniform sampler2D inputBufferA;
    uniform sampler2D inputBufferB;

    
    layout(location = 1) out vec4 gVelocity;

    void main() {
	vec4 resA = texture2D(inputBufferA, vUv);
	vec4 resB = texture2D(inputBufferB, vUv);
    float a = resA.a + resB.a * ( 1.0 - resA.a );

	vec4 res;
	res.rgb =  resA.rgb + (resB.rgb * (1.0 - resA.a));
	res.a = resA.a + resB.a * (1.0 - resA.a);
	gl_FragColor = res;
    gVelocity = vec4(0.0);
    }
`}),wf=class extends mi{constructor(t){super("HelperPass",void 0,t),this.MRTCompatible=!1,this._width=10,this._height=10,this.fullscreenMaterial=bf,this.helperPass=new Ca(!1,void 0,this.camera),this.helperPass.hasTransmissionPass=!1,this.helperPass.clear=!1,this.helperPass.renderToScreen=!1,this.helperPassOnTop=new Ca(!1,void 0,this.camera),this.helperPassOnTop.hasTransmissionPass=!1,this.helperPassOnTop.clear=!1,this.helperPassOnTop.renderToScreen=!1,this.rt=new le(10,10,{minFilter:jt,magFilter:jt,wrapS:De,wrapT:De,depthBuffer:!0})}_ensureEffectPass(){if(this.effectPass)return this.effectPass;let t=new ts({preset:ns.LOW,edgeDetectionMode:es.COLOR});return t.addEventListener("load",()=>this.onSmaaTexturesLoaded?.()),this.effectPass=new Oi(this.camera,t),this._initializeArgs&&this.effectPass.initialize(...this._initializeArgs),this.effectPass.setSize(this._width,this._height),this.effectPass}setSize(t,n){this._width=t,this._height=n,this.rt.setSize(t,n),this.effectPass?.setSize(t,n)}set sceneHelpers(t){this.helperPass.setScene(t)}get sceneHelpers(){return this.helperPass.getScene()}set sceneHelpersOnTop(t){this.helperPassOnTop.setScene(t)}get sceneHelpersOnTop(){return this.helperPassOnTop.getScene()}setCamera(t){this.helperPass.setCamera(t),this.helperPassOnTop.setCamera(t)}initialize(t,n,e){super.initialize(t,n,e),this._initializeArgs=[t,n,e],this.effectPass?.initialize(t,n,e)}dispose(){super.dispose(),this.rt.dispose(),this.effectPass?.dispose(),this.helperPass.dispose(),this.helperPassOnTop.dispose()}render(t,n,e){this.rt.depthTexture=n.depthTexture;let i=t.getClearAlpha();t.setClearAlpha(0),this.helperPass.clearDepth=!0,this.helperPass.clearColorOnly=!0,this.helperPass.render(t,this.rt),this.helperPassOnTop.render(t,this.rt);let a=this._ensureEffectPass();a.renderToScreen=!1,a.render(t,this.rt,e),this.fullscreenMaterial.uniforms.inputBufferA.value=e.texture,this.fullscreenMaterial.uniforms.inputBufferB.value=n.texture,t.setClearAlpha(i),t.setRenderTarget(null),t.clear(),t.render(this.scene,this.camera)}},ca=new _e({vertexShader:`#define GLSLIFY 1
#include <skinning_pars_vertex>
#include <morphtarget_pars_vertex>
out vec3 n;void main(){
#include <beginnormal_vertex>
#include <morphnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <defaultnormal_vertex>
#include <begin_vertex>
#include <morphtarget_vertex>
#include <skinning_vertex>
vec4 view_space=viewMatrix*modelMatrix*vec4(transformed,1.0);gl_Position=projectionMatrix*view_space;n=normalize(transformedNormal);}`,fragmentShader:`#define GLSLIFY 1
in vec3 n;void main(){gl_FragColor=vec4(gl_FrontFacing ? n :-n,1.0);}`,side:rn}),zn=new _e({vertexShader:`#define GLSLIFY 1
out vec2 v_uv;void main(){gl_Position=vec4(position.xy,1.0,1.0);v_uv=uv;}`,fragmentShader:`#define GLSLIFY 1
in vec2 v_uv;uniform sampler2D texture_ao_lrez;uniform sampler2D texture_depth_lrez;uniform sampler2D texture_depth_hrez;uniform float near;uniform float far;float linearize_depth(float depth_sampled){float z=depth_sampled*2.0-1.0;return(2.0*near*far)/(far+near-z*(far-near));}vec2 nearest_depth_filter(in vec2 uv){vec2 resolution=vec2(textureSize(texture_depth_lrez,0));vec2 texel_size=1.0/resolution;vec2 offset=uv-0.5*texel_size;float d_hrez=texture(texture_depth_hrez,uv).r;float a=abs(d_hrez-texture(texture_depth_lrez,offset).r);float b=abs(d_hrez-texture(texture_depth_lrez,offset+vec2(texel_size.x,0.0)).r);float c=abs(d_hrez-texture(texture_depth_lrez,offset+vec2(0.0,texel_size.y)).r);float d=abs(d_hrez-texture(texture_depth_lrez,offset+vec2(texel_size.x,texel_size.y)).r);float min_diff=min(a,min(b,min(c,d)));if(min_diff==a)return offset;if(min_diff==b)return offset+vec2(texel_size.x,0.0);if(min_diff==c)return offset+vec2(0.0,texel_size.y);if(min_diff==d)return offset+vec2(texel_size.x,texel_size.y);}void main(){
#ifdef DEBUG
float d_lrez=texture(texture_depth_lrez,v_uv).r;float d_hrez=texture(texture_depth_hrez,v_uv).r;float output_d=mix(linearize_depth(d_lrez)/far,linearize_depth(d_hrez)/far,step(0.5,v_uv.x));gl_FragColor=vec4(vec3(output_d),1.0);
#else
vec2 filtered_uv=nearest_depth_filter(v_uv);vec4 ao=texture(texture_ao_lrez,filtered_uv);gl_FragColor=vec4(ao.rgb,1.0);gl_FragColor=ao;
#endif
}`,uniforms:{texture_ao_lrez:new st(null),texture_depth_lrez:new st(null),texture_depth_hrez:new st(null),near:new st(null),far:new st(null)}}),Ef=class extends mi{constructor(t,n){super("AmbientOcclusionPass",void 0,n),this.fogEnabled=!1,this.fogNear=1,this.fogFar=1e3,this.fogMode=0,this.fogHeightParams=new Mt(.005,.01,0),this.frameIndex=0,this.sanitizeViewport=!1,this._runHalfRes=!0,this._width=1,this._height=1;let e=1024,i=1024;this.gBuffer=new le(e,i,{type:Do?Ye:ze,depthTexture:new vn(e,i),minFilter:jt,magFilter:jt}),this.depthBufferHighRes=new le(e,i,{depthTexture:new vn(e,i)}),this.aoBuffer=new le(e,i,{minFilter:jt,magFilter:jt}),this.splineScene=t,this.splineCamera=n,this.hbaoMaterial=new _e({vertexShader:`#define GLSLIFY 1
out vec2 v_uv;void main(){v_uv=uv;gl_Position=vec4(position.xy,1.0,1.0);}`,fragmentShader:`precision highp float;precision highp int;precision highp sampler2D;
#define GLSLIFY 1
in vec2 v_uv;const float pi=3.14159265;const float num_steps=4.0;const float num_directions=4.0;uniform float near;uniform float far;uniform float fov;uniform vec4 proj_info;uniform bool is_ortho;uniform vec2 resolution;uniform float radius_of_influence;uniform float radius_in_screen_space;uniform float exponent;uniform vec3 ao_color;uniform float bias;uniform sampler2D texture_depth;uniform sampler2D texture_normals;uniform sampler2D texture_blue_noise;uniform sampler2D texture_color_pass;const vec2 blue_noise_in_disk[16]=vec2[16](vec2(0.4787119925022125,0.875764012336731),vec2(-0.3379560112953186,-0.7939590215682983),vec2(-0.9552590250968933,-0.028163999319076538),vec2(0.8645269870758057,0.3256889879703522),vec2(0.20934200286865234,-0.3956570029258728),vec2(-0.10677900165319443,0.6725850105285645),vec2(0.15621300041675568,0.2351129949092865),vec2(-0.4136439859867096,-0.08285599946975708),vec2(-0.41566699743270874,0.3239090144634247),vec2(0.14189599454402924,-0.9399799704551697),vec2(0.9549319744110107,-0.18251599371433258),vec2(-0.7661839723587036,0.4107989966869354),vec2(-0.4349119961261749,-0.45884498953819275),vec2(0.4152419865131378,-0.07872399687767029),vec2(0.7283350229263306,-0.4917770028114319),vec2(-0.05808600038290024,-0.06640099734067917));uniform int frame_index;uniform bool fog_enabled;uniform float fog_near;uniform float fog_far;uniform float fog_mode;uniform vec3 fog_height_params;uniform mat4 camera_world_matrix;float height_fog_factor(vec3 fog_world_delta,float fog_dist,vec3 camera_world_pos){float density=fog_height_params.x;float falloff=fog_height_params.y;float rel_y=camera_world_pos.y-fog_height_params.z;float cam_density=density*exp(clamp(-falloff*rel_y,-60.0,60.0));float x=clamp(falloff*fog_world_delta.y,-60.0,60.0);float x_safe=(x>=0.0 ? 1.0 :-1.0)*max(abs(x),1e-4);float optical_depth=cam_density*fog_dist*(1.0-exp(-x_safe))/x_safe;return 1.0-exp(-max(optical_depth,0.0));}vec3 uv_to_view_space(vec2 uv,float eye_z){return vec3((uv*proj_info.xy+proj_info.zw)*(is_ortho ? 1.0 : eye_z),eye_z);}float linearize_depth(float depth_sampled){float z=is_ortho ? depth_sampled : depth_sampled*2.0-1.0;return mix((2.0*near*far)/(far+near-z*(far-near)),near+z*(far-near),float(is_ortho));}vec3 get_view_position(vec2 uv_coords){float linear_depth=linearize_depth(texture(texture_depth,uv_coords).x);return uv_to_view_space(uv_coords,linear_depth);}vec3 min_difference(vec3 p,vec3 right,vec3 left){vec3 v1=right-p;vec3 v2=p-left;return(dot(v1,v1)<dot(v2,v2))? v1 : v2;}vec3 rebuild_normal(in vec2 uv,in vec3 p){vec2 one_over_resolution=1.0/resolution;vec3 r=get_view_position(uv+vec2(one_over_resolution.x,0));vec3 l=get_view_position(uv+vec2(-one_over_resolution.x,0));vec3 t=get_view_position(uv+vec2(0,one_over_resolution.y));vec3 b=get_view_position(uv+vec2(0,-one_over_resolution.y));return normalize(cross(min_difference(p,r,l),min_difference(p,t,b)));}float falloff(float distance_squared){float neg_inv_r2=-1.0/(radius_of_influence*radius_of_influence);return distance_squared*neg_inv_r2+1.0;}float ao_contribution(vec3 P,vec3 N,vec3 S){vec3 to_sample=S-P;float norm_squared=dot(to_sample,to_sample);float norm=sqrt(norm_squared);float cos_theta=dot(N,to_sample)/max(norm,1e-4);return clamp(cos_theta-bias,0.0,1.0)*clamp(falloff(norm_squared),0.0,1.0);}float compute_ambient_occlusion(vec2 uv,float radius_in_screen_space,vec3 pc,vec3 view_space_n){vec2 one_over_resolution=1.0/resolution;ivec2 noise_uv=ivec2(gl_FragCoord.xy)&ivec2(127);float noise=texelFetch(texture_blue_noise,noise_uv,0).r;noise=fract(noise+0.61803398875*float(frame_index));float theta=noise*2.0*3.1415;float ct=cos(theta);float st=sin(theta);float step_size=radius_in_screen_space/(num_steps+1.0);const float angle_step=2.0*pi/num_directions;float contribution=0.0;for(int i=0;i<int(num_directions);++i){float current_pixel=step_size+1.0;for(int j=0;j<int(num_steps);++j){int index=i*int(num_steps)+j;vec2 blue_noise_sample=blue_noise_in_disk[index];vec2 disk_point;disk_point.x=blue_noise_sample.x*ct-blue_noise_sample.y*st;disk_point.y=blue_noise_sample.x*st+blue_noise_sample.y*ct;vec2 sample_direction=disk_point;vec2 snapped_uv=round(current_pixel*sample_direction)*one_over_resolution+uv;vec3 ps=get_view_position(snapped_uv);current_pixel+=step_size;contribution+=ao_contribution(pc,view_space_n,ps);}}float mult=1.0/(1.0-bias);contribution*=mult/(num_directions*num_steps);return clamp(1.0-contribution*2.0,0.0,1.0);}
#define USE_GBUFFER_NORMALS
void main(){vec3 view_space_p=get_view_position(v_uv);
#ifdef USE_GBUFFER_NORMALS
vec3 view_space_n=texture(texture_normals,v_uv).rgb;view_space_n.z*=-1.0;
#else
vec3 view_space_n=-rebuild_normal(v_uv,view_space_p);
#endif
float radius_ss=max(radius_in_screen_space/(is_ortho ? 1.0 : view_space_p.z),num_steps+1.0);float ao=compute_ambient_occlusion(v_uv,radius_ss,view_space_p,view_space_n);float final=pow(ao,exponent);if(view_space_p.z>=far){final=1.0;}vec3 color=mix(ao_color,vec3(1.0),final);if(fog_enabled){float fog_linear=smoothstep(fog_near,fog_far,view_space_p.z);vec3 world_p=(camera_world_matrix*vec4(view_space_p.xy,-view_space_p.z,1.0)).xyz;vec3 cam_pos=camera_world_matrix[3].xyz;float fog_height=height_fog_factor(world_p-cam_pos,max(length(world_p-cam_pos),1e-6),cam_pos);float w_linear=1.0-step(0.5,fog_mode)+step(1.5,fog_mode);float w_height=step(0.5,fog_mode);float fog_factor=1.0-(1.0-fog_linear*w_linear)*(1.0-fog_height*w_height);color=mix(color,vec3(1.0),fog_factor);}gl_FragColor=vec4(color,1.0);}`,uniforms:{near:new st(null),far:new st(null),fov:new st(null),proj_info:new st(new ae),is_ortho:new st(!1),resolution:new st(new _t),radius_of_influence:new st(8),radius_in_screen_space:new st(1),exponent:new st(1),ao_color:new st(new Mt),bias:new st(.5),texture_depth:new st(null),texture_normals:new st(null),texture_blue_noise:new st(null),frame_index:new st(0),fog_enabled:new st(!1),fog_near:new st(1),fog_far:new st(1e3),fog_mode:new st(0),fog_height_params:new st(new Mt(.005,.01,0)),camera_world_matrix:new st(new En)}}),this.radius=128,this.aoColor={r:0,g:0,b:0},this.bias=.5,this.hbaoMaterial.uniforms.texture_depth.value=this.gBuffer.depthTexture,this.hbaoMaterial.uniforms.texture_normals.value=this.gBuffer.texture,this.needsSwap=!0,this.aaBuffer=new le(e,i,{minFilter:jt,magFilter:jt,wrapS:De,wrapT:De,depthBuffer:!1,type:ze})}_ensureEffectPass(){if(this.effectPass)return this.effectPass;let t=new ts({preset:ns.ULTRA,edgeDetectionMode:es.COLOR});t.addEventListener("load",()=>this.onSmaaTexturesLoaded?.()),this.effectPass=new Oi(this.camera,t),this._initializeArgs&&this.effectPass.initialize(...this._initializeArgs);let n=this._runHalfRes?.5:1;return this.effectPass.setSize(this._width*n,this._height*n),this.effectPass}initialize(t,n,e){super.initialize(t,n,e),this._initializeArgs=[t,n,e],this.effectPass?.initialize(t,n,e)}setBlueNoiseTexture(t){this.hbaoMaterial.uniforms.texture_blue_noise.value=t}setSize(t,n){this._width=t,this._height=n,this.depthBufferHighRes.setSize(t,n);let e=this._runHalfRes?.5:1,i=t*e,a=n*e;this.gBuffer.setSize(i,a),this.aoBuffer.setSize(i,a),this.hbaoMaterial.uniforms.resolution.value.set(i,a),this.aaBuffer.setSize(i,a),this.effectPass?.setSize(i,a)}get runHalfRes(){return this._runHalfRes}set runHalfRes(t){this._runHalfRes=t,this.setSize(this._width,this._height)}setCamera(t){this.splineCamera=t}setScene(t){this.splineScene=t}setDepthTexture(t){this.depthBufferHighRes.depthTexture=t,zn.uniforms.texture_depth_hrez.value=t,zn.needsUpdate=!0}render(t,n,e){let i=null,a=null,r=null,o=null,l=s=>{t.setViewport(0,0,s.width,s.height)};this.sanitizeViewport&&(i=new ae,a=new ae,t.getViewport(i),t.getScissor(a),r=t.getScissorTest(),o=t.getRenderTarget(),t.setScissorTest(!1)),this.splineScene.overrideMaterial=ca;let c=this.splineCamera.layers.mask;if(this.splineCamera.layers.set(5),t.setRenderTarget(this.gBuffer),this.sanitizeViewport&&l(this.gBuffer),t.clear(),t.render(this.splineScene,this.splineCamera),this.runHalfRes&&(ca.colorWrite=!1,t.setRenderTarget(this.depthBufferHighRes),this.sanitizeViewport&&l(this.depthBufferHighRes),t.clear(),t.render(this.splineScene,this.splineCamera),ca.colorWrite=!0,t.state.buffers.color.setMask(!0)),this.splineScene.overrideMaterial=null,this.splineCamera.layers.mask=c,this.hbaoMaterial.uniforms.radius_of_influence.value=this.radius,this.hbaoMaterial.uniforms.ao_color.value.set(this.aoColor.r,this.aoColor.g,this.aoColor.b),this.hbaoMaterial.uniforms.bias.value=this.bias,this.hbaoMaterial.uniforms.fog_enabled.value=this.fogEnabled,this.hbaoMaterial.uniforms.fog_near.value=this.fogNear,this.hbaoMaterial.uniforms.fog_far.value=this.fogFar,this.hbaoMaterial.uniforms.fog_mode.value=this.fogMode,this.hbaoMaterial.uniforms.fog_height_params.value.copy(this.fogHeightParams),this.hbaoMaterial.uniforms.camera_world_matrix.value.copy(this.splineCamera.matrixWorld),this.hbaoMaterial.uniforms.frame_index.value=this.frameIndex,this.frameIndex++,this.splineCamera.isPerspectiveCamera){this.hbaoMaterial.uniforms.near.value=this.splineCamera.perspCamera.near,this.hbaoMaterial.uniforms.far.value=this.splineCamera.perspCamera.far;let s=this.splineCamera.perspCamera.projectionMatrix.elements,h=2/s[0],S=2/s[5],g=-(1-s[8])/s[0],T=-(1+s[9])/s[5];this.hbaoMaterial.uniforms.proj_info.value.set(h,S,g,T);let d=this.splineCamera.perspCamera.fov*(Math.PI/180),w=this.hbaoMaterial.uniforms.resolution.value.y/(2*Math.tan(.5*d)),f=.5*this.hbaoMaterial.uniforms.radius_of_influence.value*w;this.hbaoMaterial.uniforms.radius_in_screen_space.value=f,this.hbaoMaterial.uniforms.is_ortho.value=!1}else{this.hbaoMaterial.uniforms.near.value=this.splineCamera.orthoCamera.near,this.hbaoMaterial.uniforms.far.value=this.splineCamera.orthoCamera.far;let s=this.splineCamera.orthoCamera.projectionMatrix.elements,h=2/s[0],S=2/s[5],g=-(1+s[12])/s[0],T=-(1-s[13])/s[5];this.hbaoMaterial.uniforms.proj_info.value.set(h,S,g,T);let d=this.hbaoMaterial.uniforms.resolution.value.y/S*.5,w=this.hbaoMaterial.uniforms.radius_of_influence.value*d;this.hbaoMaterial.uniforms.radius_in_screen_space.value=w,this.hbaoMaterial.uniforms.is_ortho.value=!0}let u=t.aoRenderTarget;if(this.runHalfRes)this.fullscreenMaterial=this.hbaoMaterial,t.setRenderTarget(this.aoBuffer),this.sanitizeViewport&&l(this.aoBuffer),t.clear(),t.render(this.scene,this.camera),this.fullscreenMaterial=zn,zn.uniforms.texture_ao_lrez.value=this.aoBuffer.texture,zn.uniforms.texture_depth_lrez.value=this.gBuffer.depthTexture,zn.uniforms.texture_depth_hrez.value=this.depthBufferHighRes.depthTexture,t.setRenderTarget(u),this.sanitizeViewport&&l(u),t.clear(),t.render(this.scene,this.camera);else{this.fullscreenMaterial=this.hbaoMaterial,t.setRenderTarget(this.aaBuffer),this.sanitizeViewport&&l(this.aaBuffer),t.clear(),t.render(this.scene,this.camera);let s=this._ensureEffectPass();s.renderToScreen=!1,s.render(t,this.aaBuffer,u)}this.sanitizeViewport&&i&&a&&r!==null&&(t.setRenderTarget(o),t.setViewport(i.x,i.y,i.z,i.w),t.setScissor(a.x,a.y,a.z,a.w),t.setScissorTest(r))}dispose(){super.dispose(),this.gBuffer.dispose(),this.depthBufferHighRes.dispose(),this.aoBuffer.dispose(),this.aaBuffer.dispose(),this.effectPass?.dispose(),this.hbaoMaterial.dispose(),this.splineScene=null,this.splineCamera=null}},Mf=class extends vi{constructor(){super(new _e({vertexShader:`
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fragmentShader:`
uniform sampler2D tInput;
uniform sampler2D tMap;
uniform vec2 resolution;
varying vec2 vUv;

uniform vec2 uResolution;
uniform vec2 uCoords;


float rectangle(vec2 st, vec2 size) {
    size = vec2(0.5) - size * 0.5;
    vec2 uv = vec2(step(size.x, st.x), step(size.y, st.y));
    uv *= vec2(step(size.x, 1.0 - st.x), step(size.y, 1.0 - st.y));

    return uv.x * uv.y;
}

uniform vec2 uSize;
uniform float uScale;
uniform float uDPR;
uniform float uCurrent;
uniform vec3 uSceneColor;

void main() {
    vec2 screenUv = gl_FragCoord.xy / uResolution.xy;
    screenUv *= 1.0 / uDPR;

    vec2 center = vec2(0.5, -0.5);
    vec2 outsideUv = screenUv;
    outsideUv += center;
    outsideUv -= uCoords.xy / uResolution.xy;
    outsideUv = (outsideUv - 0.5) + 0.5;
    outsideUv -= center;
    vec2 s = (uSize / uResolution) * uScale;
    float isOutside = 1.0 - rectangle(outsideUv, s);
    
    vec2 mid = vec2(0.5);
    vec2 insideUv = (screenUv - mid + s * mid) / s;
    vec4 background = texture2D(tInput, screenUv);
    vec4 image = texture2D(tMap, insideUv);
    gl_FragColor = mix(image, background, isOutside);
}
`,uniforms:{tInput:new st(null),tMap:new st(null),uResolution:new st(new _t),uSize:new st(new _t),uCoords:new st(new _t),uScale:new st(1),uSceneColor:new st(new se(16711680)),uDPR:new st(1),uCurrent:new st(0)}}),"tInput"),this.needsSwap=!0}get uniforms(){return this.fullscreenMaterial.uniforms}get texture(){return this.uniforms.tMap.value}set texture(t){this.uniforms.tMap.value=t}},yf=[],Cf=class extends vi{constructor(){super(new _e({vertexShader:`
void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fragmentShader:`
uniform sampler2D toScene;
uniform sampler2D fromScene;
uniform vec2 resolution;

uniform vec2 uResolution;
uniform float uDPR;

uniform float mixRatio;
uniform sampler2D tMixTexture;
uniform int useTexture;
uniform float threshold;

void main() {
	vec2 screenUv = gl_FragCoord.xy / uResolution.xy;
	screenUv *= 1.0 / uDPR;

	vec4 texel1 = texture2D( fromScene, screenUv );
	vec4 texel2 = texture2D( toScene, screenUv );

	if (useTexture==1) {
		
		vec4 transitionTexel = texture2D( tMixTexture, screenUv );
		float r = mixRatio * (1.0 + threshold * 2.0) - threshold;
		float mixf=clamp((transitionTexel.r - r)*(1.0/threshold), 0.0, 1.0);
		
		gl_FragColor = mix( texel1, texel2, mixf );
	} else {
		
		gl_FragColor = mix( texel1, texel2, mixRatio );
		
	}
}
`,uniforms:{toScene:new st(null),fromScene:new st(null),uResolution:new st(new _t),uDPR:new st(1),mixRatio:new st(0),threshold:new st(.1),useTexture:new st(0),tMixTexture:{value:yf[0]}}}),"toScene"),this.needsSwap=!0}get uniforms(){return this.fullscreenMaterial.uniforms}get texture(){return this.uniforms.fromScene.value}set texture(t){this.uniforms.fromScene.value=t}},Rf=class extends vi{constructor(){super(new _e({vertexShader:`
void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fragmentShader:`
uniform sampler2D inputBuffer;
uniform sampler2D blurredInputBuffer;
uniform sampler2D overlay;
uniform float blurIntensity;

uniform vec2 uResolution;
uniform float uDPR;

void main() {
	vec2 screenUv = gl_FragCoord.xy / uResolution.xy;
	screenUv *= 1.0 / uDPR;

	vec4 texel1 = texture2D( overlay, screenUv );
	vec4 texel2 = texture2D( inputBuffer, screenUv );
	vec4 texel3 = texture2D( blurredInputBuffer, screenUv );

	float blurMask2 = max(sign(texel1.a), 0.0) * blurIntensity;
    gl_FragColor = mix( mix(texel2, texel3, blurMask2), texel1, texel1.a );
}
`,uniforms:{inputBuffer:new st(null),blurredInputBuffer:new st(null),overlay:new st(null),uResolution:new st(new _t),uDPR:new st(1),blurIntensity:new st(0)}})),this._blurEnabled=!1,this.blurTarget=new le(1,1,{minFilter:jt,magFilter:jt,wrapS:De,wrapT:De}),this.blurPass=new jc({width:window.innerWidth,height:window.innerHeight,kernelSize:qc.HUGE,resolutionScale:.25}),this.blurPass.renderToScreen=!1,this.uniforms.blurredInputBuffer.value=this.blurTarget.texture}get uniforms(){return this.fullscreenMaterial.uniforms}get texture(){return this.uniforms.overlay.value}set texture(t){this.uniforms.overlay.value=t}setResolution(t,n,e=1){this.uniforms.uResolution.value.set(t,n),this.uniforms.uDPR.value=e,this.blurPass.setSize(t,n),this.blurTarget.setSize(t,n),this.blurPass.setSize(t,n)}get uiCanvas(){return this._uiCanvas}set uiCanvas(t){this._uiCanvas=t,t.texture&&(this.uniforms.overlay.value=t.texture);let n=t.frame;if(n){let e=n.data.backgroundBlur,i=e.radius;this._blurEnabled=e.enabled,this.uniforms.blurIntensity.value=this._blurEnabled?1:0,this.blurPass.scale=i/3}}render(t,n,e,i,a){this._blurEnabled&&(this.blurPass.setDepthTexture(this.getDepthTexture()),this.blurPass.render(t,n,this.blurTarget,i,a)),super.render(t,n,e,i,a)}dispose(){super.dispose(),this.blurTarget.dispose(),this.blurPass.dispose(),this.fullscreenMaterial.dispose(),this._uiCanvas=void 0}},Af=class extends vi{constructor(){super(new _e({vertexShader:`
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fragmentShader:`
uniform sampler2D tInput;
uniform sampler2D tOverlayImage;
varying vec2 vUv;
uniform vec2 uResolution;
uniform vec2 uRightBottom;
uniform vec2 uImageSize;
uniform float uScale;
uniform float uDPR;

vec3 blendNormal(vec3 base, vec3 blend) {
	return blend;
}

vec3 blendNormal(vec3 base, vec3 blend, float opacity) {
	return (blendNormal(base, blend) * opacity + base * (1.0 - opacity));
}

vec4 drawFixedSizeImage(sampler2D image, vec2 screenUV, vec2 imageSize, vec2 imageCoords, vec2 screenSize, float dpr) {
	vec2 uv = (screenUV * screenSize * dpr - imageCoords) / (imageSize * dpr);
	if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
		return vec4(0.0);
	}
	return texture2D(image, uv);
}

void main() {
    vec2 screenUV = gl_FragCoord.xy / (uResolution.xy * uDPR);
	vec2 imageCoords = vec2(uResolution.x * uDPR - uImageSize.x * uScale * uDPR - uRightBottom.x * uDPR, uRightBottom.y * uDPR);
    vec4 background = texture2D(tInput, screenUV);
    vec4 image = drawFixedSizeImage(tOverlayImage, screenUV, uImageSize * uScale, imageCoords, uResolution, uDPR);
    gl_FragColor = vec4(blendNormal(background.rgb, image.rgb, image.a), max(background.a, image.a));
}
`,uniforms:{tInput:new st(null),tOverlayImage:new st(null),uResolution:new st(new _t),uImageSize:new st(new _t),uRightBottom:new st(new _t(20,20)),uScale:new st(.25),uDPR:new st(1)}}),"tInput")}get uniforms(){return this.fullscreenMaterial.uniforms}get texture(){return this.uniforms.tOverlayImage.value}set texture(t){this.uniforms.tOverlayImage.value=t;let n=t.image;this.uniforms.uImageSize.value.set(n.width,n.height)}},Pf=class extends vi{constructor(){super(new _e({vertexShader:`
varying vec2 vUv;
void main() {
	vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fragmentShader:`
uniform sampler2D inputBuffer;
varying vec2 vUv;

vec3 SrgbToLinear(vec3 color) {
	
	vec3 sRGB = color.rgb;
	color.rgb = sRGB * (sRGB * (sRGB * 0.305306011 + 0.682171111) + 0.012522878);
	return color;
}

void main() {
	vec4 texel = texture2D(inputBuffer, vUv);
	texel.rgb = SrgbToLinear(texel.rgb);
    gl_FragColor = texel;
}
`,uniforms:{inputBuffer:new st(null),uResolution:new st(new _t),uDPR:new st(1)}}),"inputBuffer"),this.needsSwap=!0}get uniforms(){return this.fullscreenMaterial.uniforms}};function Ao(t,n){return n&&n.enabled&&t.push(n.effect),t}var Df=t=>Object.values($r).includes(t)?t:$r.NORMAL,Lf=class extends Lo{constructor(t,n){super(),this._needsDOFResize=n,this.postprocessingState=ul.defaultData,this._scene=new No,this._camera=new Ri,this.effects=new Map,this.blueNoiseTexture=new Li,this._renderToScreen=!0,this._isUIOverlayEnabled=!1,this.timer=new dl,this.renderer=t,this.debug=!1;for(let[i,a]of Yc())this.effects.set(i,a());this.effectComposer=new Tf(this.renderer),this.effectComposer.autoRenderToScreen=!1,this.opaquePass=new Ca(!0,this.scene,this.camera),this.opaquePass.clear=!0,this.transmissionPass=new xf(this.scene,this.camera,this.renderer),this.aoPass=new Ef(this.scene,this.camera),this.taaPass=new _f,this.taaPass.renderToScreen=!1,this.helperPass=new wf(this.camera),this.helperPass.renderToScreen=!1;let e=()=>{this.dispatchEvent({type:"smaaloaded"})};this.aoPass.onSmaaTexturesLoaded=e,this.helperPass.onSmaaTexturesLoaded=e,this.stylesOverlayPass=new Mf,this.stylesOverlayPass.enabled=!1,this.uiOverlayPass=new Rf,this.uiOverlayPass.enabled=!1,this.logoOverlayPass=new Af,this.logoOverlayPass.enabled=!1,this.sceneTransitionPass=new Cf,this.sceneTransitionPass.enabled=!1,this.srgbToLinear=new Pf,this.srgbToLinear.enabled=!1,this._initCopyPass(),this._initPasses()}set overlayTexture(t){t!==void 0?(this.stylesOverlayPass.texture=t,this.stylesOverlayPass.enabled=!0):this.stylesOverlayPass.enabled=!1}get overlayTexture(){return this.stylesOverlayPass.texture}set sceneHelpers(t){this.helperPass.sceneHelpers=t}get sceneHelpers(){return this.helperPass.sceneHelpers}set sceneHelpersOnTop(t){this.helperPass.sceneHelpersOnTop=t}get sceneHelpersOnTop(){return this.helperPass.sceneHelpersOnTop}get scene(){return this._scene}set scene(t){this._scene=t,this.opaquePass.setScene(t),this.transmissionPass.setScene(t),this.aoPass.setScene(t)}get camera(){return this._camera}set camera(t){let n=this._camera!==t;this._camera=t,this.opaquePass.setCamera(t),this.transmissionPass.setCamera(t),n&&this.transmissionPass.updatePasses(this.renderer),this.aoPass.setCamera(t),this.helperPass.setCamera(t),this.effects.get("depthOfField")?.setCamera(t)}updateRenderToScreen(){let t=!1;for(let n=this.effectComposer.passes.length-1;n>=0;n--){let e=this.effectComposer.passes[n];e.enabled!==!0||t||!this._renderToScreen?e.renderToScreen=!1:(e.renderToScreen=!0,t=!0)}}get isUIOverlayEnabled(){return this._isUIOverlayEnabled}disableUIOverlay(){this._isUIOverlayEnabled=!1}enableUIOverlay(){this._isUIOverlayEnabled=!0}disableHelpers(){this.helperPass.enabled=!1,this.updateRenderToScreen()}enableHelpers(){this.helperPass.enabled=!0,this.updateRenderToScreen()}updateBlueNoiseTexture(t){this.blueNoiseTexture=new Li(t,128,128),this.blueNoiseTexture.wrapS=ai,this.blueNoiseTexture.wrapT=ai,this.blueNoiseTexture.minFilter=Te,this.blueNoiseTexture.magFilter=Te,this.blueNoiseTexture.needsUpdate=!0}setAmbientOcclusionParams(t,n,e,i,a,r,o,l,c){this.aoPass.enabled=t,this.aoPass.radius=n,this.aoPass.bias=e,this.aoPass.aoColor=i,this.aoPass.fogEnabled=a,this.aoPass.fogNear=r,this.aoPass.fogFar=o,this.aoPass.fogMode=Sn.getModeIndex({mode:l.mode}),this.aoPass.fogHeightParams.set(l.density,l.heightFalloff,l.heightBase),this.aoPass.runHalfRes!==!c&&(this.aoPass.runHalfRes=!c)}setTransmissionPassEnabled(t){this.transmissionPass.enabled=t,this.opaquePass.hasTransmissionPass=t}_initPasses(){if(this.uvEffectPass?.dispose(),this.effectPass?.dispose(),this.effectComposer.removeAllPasses(),this.transmissionPass.updatePasses(this.renderer),this.effectComposer.addPass(this.aoPass),this.effectComposer.addPass(this.opaquePass),this.effectComposer.addPass(this.transmissionPass),this.effectComposer.addPass(this.taaPass),this.postprocessingState.enabled){let t=[this.effects.get("pixelation")].reduce(Ao,[]);t.length>0&&(this.uvEffectPass=new Oi(this.camera,...t),this.uvEffectPass.renderToScreen=!1,this.uvEffectPass.encodeOutput=!1,this.effectComposer.addPass(this.uvEffectPass));let n=[this.effects.get("chromaticAberration"),this.effects.get("bloom"),this.effects.get("depthOfField"),this.effects.get("colorAverage"),this.effects.get("hueSaturation"),this.effects.get("brightnessContrast"),this.effects.get("lut"),this.effects.get("vignette"),this.effects.get("noise")].reduce(Ao,[]);if(n.length>0&&(this.effectPass=new Oi(this.camera,...n),this.effectPass.renderToScreen=!1,this.effectPass.encodeOutput=!1,this.effectComposer.addPass(this.effectPass),this._needsDOFResize&&this.effects.get("depthOfField")?.enabled&&window!==void 0)){let e=this.renderer.viewportWidth,i=this.renderer.viewportHeight;this.renderer.setSize(e-1,i-1),this.renderer.setSize(e,i)}}this.effectComposer.addPass(this.stylesOverlayPass),this.effectComposer.addPass(this.uiOverlayPass),this.effectComposer.addPass(this.sceneTransitionPass),this.effectComposer.addPass(this.helperPass),this.effectComposer.addPass(this.srgbToLinear),this.effectComposer.addPass(this.logoOverlayPass)}_initCopyPass(){if(this._savePass)return;let t=new _t;this.renderer.getDrawingBufferSize(t),this._rt=new le(t.x,t.y,{depthBuffer:!1,stencilBuffer:!1,wrapS:ai,wrapT:ai}),this._rt.samples=0,this.renderer.outputColorSpace===tn&&(this._rt.texture.colorSpace=tn),this._savePass=new va(this._rt,!1),this._savePass.renderToScreen=!1}setCopyPass(t){this._rt=t,this._savePass=new va(this._rt,!1),this.renderToScreen=!1}get renderToScreen(){return this._renderToScreen}set renderToScreen(t){if(this._renderToScreen===t)return;let n=this.effectComposer;!n||(t===!0?n.removePass(this._savePass):n.addPass(this._savePass),this._renderToScreen=t,this.updateRenderToScreen())}get sceneTransitionFromTexture(){return this.sceneTransitionPass.texture}set sceneTransitionFromTexture(t){t!==this.sceneTransitionPass.texture&&(t!==null?this.sceneTransitionPass.enabled=!0:(this.sceneTransitionPass.enabled=!1,this.updateRenderToScreen()),this.sceneTransitionPass.texture=t)}setWatermark(t){this.logoOverlayPass.enabled=t!==null,t&&(this.logoOverlayPass.texture=t)}get texture(){return this._rt&&this._rt.texture}get renderTarget(){return this._rt}updatePostprocessing(t){let{enabled:n,...e}=t,i=!1;n!==this.postprocessingState.enabled&&(i=!0);for(let r of Object.entries(e)){let o=r[1],l=this.effects.get(r[0]);if(!l){let c=Kc(r[0]);c?(l=c(),this.effects.set(r[0],l),r[0]==="depthOfField"&&l.setCamera(this._camera)):o?.enabled&&Zc(r[0],"webgl")}if(l&&o){l.enabled!==o.enabled&&(i=!0),l.enabled=o.enabled;for(let[c,u]of Object.entries(o))c==="blendFunction"?l.blendFunction=Df(u):l[c]=u}}let a=this.effects.get("lut");!e.lut&&a?.enabled&&(a.enabled=!1,i=!0),this.postprocessingState=t,i&&this._initPasses()}render(){this.renderer.shadowMap.type===ua&&this._normalizeShadowDepthTextures(),this.timer.update(),this.effectComposer.render(this.timer.getDelta())}_normalizeShadowDepthTextures(){this._scene.traverse(t=>{let n=t;if(!n.isLight)return;let e=n.shadow?.map?.depthTexture;e&&e.compareFunction!==null&&(e.compareFunction=null,e.minFilter=Te,e.magFilter=Te,e.needsUpdate=!0)})}setScissor(t,n,e,i){t instanceof ae?(this.effectComposer.inputBuffer.scissor.set(t.x,t.y,t.z,t.w),this.effectComposer.outputBuffer.scissor.set(t.x,t.y,t.z,t.w)):(this.effectComposer.inputBuffer.scissor.set(t,n,e,i),this.effectComposer.outputBuffer.scissor.set(t,n,e,i));let a=this.renderer.getPixelRatio();this.effectComposer.inputBuffer.scissor.multiplyScalar(a),this.effectComposer.outputBuffer.scissor.multiplyScalar(a),this.renderer.setScissor(t,n,e,i)}setScissorTest(t){this.effectComposer.inputBuffer.scissorTest=t,this.effectComposer.outputBuffer.scissorTest=t,this.renderer.setScissorTest(t)}setViewport(t,n,e,i){t instanceof ae?(this.effectComposer.inputBuffer.viewport.copy(t),this.effectComposer.outputBuffer.viewport.copy(t)):(this.effectComposer.inputBuffer.viewport.set(t,n,e,i),this.effectComposer.outputBuffer.viewport.set(t,n,e,i))}resize(t,n,e){if(this.effectComposer.setSize(t,n,e),this._rt){let i=this.renderer.getPixelRatio();this._rt.setSize(t*i,n*i)}}dispose(){this.uvEffectPass?.dispose(),this.effectPass?.dispose(),this.effectComposer.dispose(),this.blueNoiseTexture.dispose(),this._rt?.dispose(),this.effects.forEach(t=>t.dispose()),this.effects.clear(),this._scene=void 0,this._camera=void 0,this.renderer=void 0}},je=new Bi,Po=new _t,Vf=class extends Vd{constructor(t){super(t),this._pixelRatio=this.getPixelRatio(),this.viewportWidth=1,this.viewportHeight=1,this.resolution=new _t,this.dummyCamera=new Ri,this.sceneTransitionDuration=0,this.sceneTransitionTimeRemaining=-1,this.manageShadowUpdates=!1,this.forceShadowUpdates=!1,this._warnedNoGlobalIllumination=!1,this._warnedNoGodRays=!1,this.clear=(a=!0,r=!0,o=!0)=>{let l=this.getContext(),c=0;a&&(c|=l.COLOR_BUFFER_BIT),r&&(c|=l.DEPTH_BUFFER_BIT),o&&(c|=l.STENCIL_BUFFER_BIT),l.clear(c),l.clearBufferfv(l.COLOR,1,[0,0,0,1])},(()=>{if(!Co.test(ft.lights_pars_begin)){if(ft.lights_pars_begin.includes(yo))return;throw new Error("spe: could not find getDistanceAttenuation in lights_pars_begin — three shader chunk layout changed")}ft.lights_pars_begin=ft.lights_pars_begin.replace(Co,yo)})(),this.pipeline=new Lf(this,t?.needsDOFResize??!1),this.autoClear=!1;let n=this.renderBufferDirect;this.renderBufferDirect=(a,r,o,l,c,u)=>{il(l)&&n.call(this,a,r,o,l.getDepthPrepassTwin(l.side),c,u),n.call(this,a,r,o,l,c,u)};let e=this.setPixelRatio.bind(this),i=this.setSize.bind(this);this.shadowMap.enabled=!0,this.shadowMap.type=ua,this.dummyCamera.matrixAutoUpdate=!1,this.domElement.removeAttribute("data-engine"),this._applyPreferredDrawingBufferColorSpace(),this.setPixelRatio=a=>{this._pixelRatio!==a&&(this._pixelRatio=a,e(a))},this.setSize=(a,r,o=!0)=>{(this.viewportWidth!==a||this.viewportHeight!==r)&&(this.viewportWidth=a,this.viewportHeight=r,i(a,r,o),this.normalRenderTarget?.setSize(a*this._pixelRatio,r*this._pixelRatio),this._resizeTransmission(a,r),this.transmissionDepthTarget?.setSize(a*this._pixelRatio/2,r*this._pixelRatio/2),this.pipeline.resize(a,r,o))},this._superDispose=this.dispose,this.dispose=this._currentDispose}get temporalAAEnabled(){return ot.taaEnabled.value}_applyPreferredDrawingBufferColorSpace(){let t=this.getContext();if(t&&"drawingBufferColorSpace"in t)try{t.drawingBufferColorSpace="display-p3"}catch(n){console.warn(n)}}get outputColorSpace(){return super.outputColorSpace}set outputColorSpace(t){super.outputColorSpace=t,this._applyPreferredDrawingBufferColorSpace()}createAORenderTarget(){this.aoRenderTarget===void 0&&(this.aoRenderTarget=new le(this.viewportWidth*this._pixelRatio,this.viewportHeight*this._pixelRatio,{generateMipmaps:!1,minFilter:jt,magFilter:jt,wrapS:De,wrapT:De,depthBuffer:!1}))}_resizeTransmission(t,n){this.transmissionRenderTarget?.setSize(t*this._pixelRatio/(this.hdTransmission?1:2),n*this._pixelRatio/(this.hdTransmission?1:2)),this.aoRenderTarget?.setSize(t*this._pixelRatio/1,n*this._pixelRatio/1)}get hdTransmission(){return ot.transmissionLod.value===1}set hdTransmission(t){ot.transmissionLod.value=t===!0?1:2,this._resizeTransmission(this.viewportWidth,this.viewportHeight)}createTransmissionRenderTarget(){this.transmissionRenderTarget===void 0&&(this.transmissionRenderTarget=new le(this.viewportWidth*this._pixelRatio/(this.hdTransmission?1:2),this.viewportHeight*this._pixelRatio/(this.hdTransmission?1:2),{generateMipmaps:!0,minFilter:Pn,magFilter:jt,wrapS:De,wrapT:De,depthBuffer:!1}),this.transmissionDepthTarget=new le(this.viewportWidth*this._pixelRatio/2,this.viewportHeight*this._pixelRatio/2,{minFilter:Te,magFilter:Te,depthBuffer:!1}))}createNormalRenderTarget(t){let n=t.outline&&t.cavity?"both":t.cavity?"normals":"hash";this.normalRenderTarget!==void 0&&this.normalRenderTargetFlavor!==n&&(this.normalRenderTarget.depthTexture?.dispose(),this.normalRenderTarget.dispose(),this.normalRenderTarget=void 0),this.normalRenderTarget===void 0&&(this.normalRenderTarget=new le(this.viewportWidth*this._pixelRatio,this.viewportHeight*this._pixelRatio,{count:n==="both"?2:1,generateMipmaps:!1,minFilter:Te,magFilter:Te,type:n==="normals"?Ye:ze,depthTexture:new vn(this.viewportWidth*this._pixelRatio,this.viewportHeight*this._pixelRatio)}),n==="both"&&(this.normalRenderTarget.textures[1].type=Ye),this.normalRenderTargetFlavor=n)}renderNormal(t,n,e){if(this.normalRenderTarget){this.setClearColor(0),e.layers.enable(8),e.layers.disable(0),e.layers.disable(3),n.traverseEntity(a=>{a.layers.isEnabled(8)&&(a.copyPreviousMatrix=!1)}),this.setRenderTarget(this.normalRenderTarget),this.clear(),Ys.value=e instanceof Ri?(e.far-e.near)/1e4:1;let i=this.normalRenderTargetFlavor??"hash";n.overrideMaterial=i==="both"?gf:i==="normals"?vf:mf,this.render(n,e),this.setClearColor(n.bgColor,n.bgColor.a),this.setRenderTarget(null),n.overrideMaterial=t.wireframeState?tr:null,e.layers.enable(0),e.layers.enable(3),n.traverseEntity(a=>{a.layers.isEnabled(8)&&(a.copyPreviousMatrix=!0)})}}renderSplineSceneWithDummyCamera(t,n,e=1){this.dummyCamera.copyPreviewView(n,this.viewportWidth/this.viewportHeight);for(let i=0;i<e;i++)this.renderSplineScene(t,this.dummyCamera)}renderSplineScene(t,n,{sceneHelpers:e=this.sceneHelpers,sceneHelpersOnTop:i=this.sceneHelpersOnTop,overrideTransmission:a,overrideNormal:r}={}){el(this),Cc();let o=t instanceof al?t.activePage:t,l=o.visible;o.visible=!0;let c=o.scene,u=rl.isSoft(o.data.shadow)?ua:li;if(this.shadowMap.type!==u&&(this.shadowMap.type=u,o.traverseEntity(w=>{let f=w;f.isLight&&f.shadow?.map&&(f.shadow.map.dispose(),f.shadow.map=null,f.shadow.needsUpdate=!0)}),c.markShadowsDirty()),this.setClearColor(o.bgColor,o.bgColor.a),o.penumbraSizeArray.forEach((w,f)=>{ot.penumbraSize.value[f]=w}),ot.pixelRatioNode.value=this.getPixelRatio(),this.resolution.x!==0&&this.resolution.y!==0?ot.resolution.value.set(this.resolution.x,this.resolution.y):ot.resolution.value.set(this.viewportWidth*this._pixelRatio,this.viewportHeight*this._pixelRatio),r!==void 0)ot.normalRenderTarget.value=r,ot.normalRenderTargetDepth.value=je,ot.normalViewRenderTarget.value=je;else if(c.needsNormal()){let w=c.normalPassNeeds();this.createNormalRenderTarget(w);let f=this.normalRenderTargetFlavor,_=this.normalRenderTarget.textures;ot.normalRenderTarget.value=f==="normals"?je:_[0],ot.normalRenderTargetDepth.value=this.normalRenderTarget.depthTexture,ot.normalViewRenderTarget.value=f==="both"?_[1]:f==="normals"?_[0]:je,this.renderNormal(c,o,n)}Un.spe_fogMode.value=Sn.getModeIndex({mode:o.fogMode}),Un.spe_fogHeightParams.value.set(o.fogDensity??Sn.getDensity({}),o.fogHeightFalloff??Sn.getHeightFalloff({}),o.fogHeightBase??Sn.getHeightBase({}));let s=o.data.ao,h=s.occlusion&&!0;if(h&&(this.createAORenderTarget(),ot.aoRenderTarget.value=this.aoRenderTarget.texture),ot.aoEnabled.value=h,this.pipeline.setAmbientOcclusionParams(h,s.radius,s.bias,o.aoColor,o.fog!==null,o.backupFog.near,o.backupFog.far,{mode:o.fogMode??"linear",density:o.fogDensity??Sn.getDensity({}),heightFalloff:o.fogHeightFalloff??Sn.getHeightFalloff({}),heightBase:o.fogHeightBase??Sn.getHeightBase({})},s.aoFullRes&&!Do),this.pipeline.aoPass.setBlueNoiseTexture(this.pipeline.blueNoiseTexture),o.data.gi?.enabled===!0&&!this._warnedNoGlobalIllumination&&(this._warnedNoGlobalIllumination=!0,console.warn("[spline] Global illumination requires the WebGPU renderer; ignored on the WebGL pipeline.")),o.data.godRays?.enabled===!0&&!this._warnedNoGodRays&&(this._warnedNoGodRays=!0,console.warn("[spline] God rays require the WebGPU renderer; ignored on the WebGL pipeline.")),this.pipeline.isUIOverlayEnabled&&o.uiCanvas?.enabled&&o.uiCanvas.texture&&o.uiCanvas.texture.image.width>0){let w=this.getSize(Po),f=this.getPixelRatio();(o.uiCanvas.width!==this.viewportWidth||o.uiCanvas.height!==this.viewportHeight||o.uiCanvas.dpr!==f)&&o.uiCanvas.applySize({width:this.viewportWidth,height:this.viewportHeight},f),o.uiCanvas.render(this),this.pipeline.uiOverlayPass.uiCanvas=o.uiCanvas,this.pipeline.uiOverlayPass.enabled=!0,this.pipeline.uiOverlayPass.setResolution(w.x,w.y,f),this.pipeline.updateRenderToScreen()}else this.pipeline.uiOverlayPass.enabled=!1,this.pipeline.updateRenderToScreen();if(this.pipeline.logoOverlayPass.enabled){let w=this.getSize(Po),f=this.getPixelRatio();this.pipeline.logoOverlayPass.uniforms.uResolution.value.set(w.x,w.y),this.pipeline.logoOverlayPass.uniforms.uDPR.value=f}let S=!1;if(a!==void 0)ot.transmissionRenderTarget.value=a,ot.transmissionRenderTargetDepth.value=je,this.pipeline.setTransmissionPassEnabled(!1);else{let w=c.needsTransmission();w&&(this.transmissionRenderTarget===void 0&&(S=!0),this.createTransmissionRenderTarget(),ot.transmissionRenderTarget.value=this.transmissionRenderTarget.texture,ot.aspectRatio.value=(g=this.viewportWidth)>=(T=this.viewportHeight)?new _t(T/g,1):new _t(1,g/T),ot.transmissionRenderTargetDepth.value=this.transmissionDepthTarget.texture),this.pipeline.setTransmissionPassEnabled(w)}var g,T;n.layers.enable(3),n.layers.enable(8),n.layers.enable(4),this.pipeline.sceneHelpers=e,this.pipeline.sceneHelpersOnTop=i,this.pipeline.taaPass.enabled=this.temporalAAEnabled,this.pipeline.scene=o,this.pipeline.camera=n,S&&this.pipeline.transmissionPass.updatePasses(this);let d=Qs(o.postprocessing);this.pipeline.postprocessingState!==d&&(this.pipeline.updatePostprocessing(d),!e&&!i&&this.pipeline.disableHelpers()),this.clearAlphaOverride!==void 0&&this.setClearAlpha(this.clearAlphaOverride),c.shapeBlendIntances.forEach(w=>{w.onBeforeShadowPass(this)}),ol(o)&&(c.shadowsDirty=!0),this.manageShadowUpdates&&(this.shadowMap.autoUpdate=!1,(c.shadowsDirty||this.forceShadowUpdates)&&(this.shadowMap.needsUpdate=!0)),o.overrideMaterial=c.wireframeState?tr:null,this.pipeline.render(),this.manageShadowUpdates&&(c.shadowsDirty=!1),this.temporalAAEnabled&&(ot.frameIndex.value=(ot.frameIndex.value+1)%16),n instanceof Ri&&n.copyHistory(),o.visible=l}renderFromSceneForSceneTransitionPass(t,n,e){this.pipeline.renderToScreen=!1,this.pipeline.renderTarget,this.renderSplineScene(t,n),this.pipeline.sceneTransitionFromTexture=this.pipeline.renderTarget.texture,this.sceneTransitionDuration=e,this.sceneTransitionTimeRemaining=e,this.pipeline.renderToScreen=!0;let i=this.pipeline.sceneTransitionPass.uniforms;i.uDPR.value=window.devicePixelRatio,i.uResolution.value.set(this.domElement.width,this.domElement.height).divideScalar(window.devicePixelRatio)}_currentDispose(){this._superDispose(),this.pipeline.dispose(),this.aoRenderTarget?.dispose(),this.aoRenderTarget=void 0,this.transmissionRenderTarget?.dispose(),this.transmissionRenderTarget=void 0,this.transmissionDepthTarget?.dispose(),this.transmissionDepthTarget=void 0,this.normalRenderTarget?.depthTexture?.dispose(),this.normalRenderTarget?.dispose(),this.normalRenderTarget=void 0,this.normalRenderTargetFlavor=void 0,this.dummyCamera.dispose(),this.dummyCamera=void 0,ot.normalRenderTarget.value=je,ot.normalRenderTargetDepth.value=je,ot.normalViewRenderTarget.value=je,ot.transmissionRenderTarget.value=je,ot.transmissionRenderTargetDepth.value=je,ot.aoRenderTarget.value=je}};export{Vf as SplineRenderer,ot as rendererGlobals};
