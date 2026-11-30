module.exports = [
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime;
}),
"[project]/src/App.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Chk9Route",
    ()=>Chk9Route,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
const clamp = (value, minimum, maximum)=>Math.min(Math.max(value, minimum), maximum);
const DISCOVERY_DELAYS = {
    chk9: 1800,
    ai: 4200,
    physical: 5600,
    dead: 7000,
    capital: 8600,
    tool: 10200,
    consumer: 11800,
    research: 13400
};
const DEFAULT_VIEWPORT = {
    width: 1440,
    height: 900
};
function Chk9Route() {
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('black');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const timers = [
            window.setTimeout(()=>setPhase('project'), 900),
            window.setTimeout(()=>setPhase('chk9'), 2400),
            window.setTimeout(()=>setPhase('description'), 4200)
        ];
        return ()=>timers.forEach((timer)=>window.clearTimeout(timer));
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "chk9-route",
        "aria-live": "polite",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `chk9-text project ${phase === 'project' || phase === 'chk9' || phase === 'description' ? 'visible' : ''}`,
                children: "PROJECT 01"
            }, void 0, false, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 60,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `chk9-text chk9 ${phase === 'chk9' || phase === 'description' ? 'visible' : ''}`,
                children: "CHK9"
            }, void 0, false, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `chk9-text description ${phase === 'description' ? 'visible' : ''}`,
                children: "learn quant trading without being a coder"
            }, void 0, false, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 66,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/App.tsx",
        lineNumber: 59,
        columnNumber: 5
    }, this);
}
function App() {
    const [viewport, setViewport] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(DEFAULT_VIEWPORT);
    const [route, setRoute] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>window.location.pathname === '/chk9' ? '/chk9' : '/');
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        chk9: false,
        ai: false,
        physical: false,
        dead: false,
        capital: false,
        tool: false,
        consumer: false,
        research: false
    });
    const [chk9, setChk9] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        lineX: 160,
        value: 97.42,
        moving: false,
        frozen: false,
        choice: null,
        complete: false,
        label: false
    });
    const [aiState, setAiState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        expanded: false,
        round: 0,
        answered: false,
        result: '',
        done: false
    });
    const [physicalState, setPhysicalState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        dragging: false,
        x: 110,
        y: 720,
        vx: 0,
        vy: 0,
        throws: 0,
        unfolded: false,
        revealed: false
    });
    const [deadState, setDeadState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        count: 0,
        alive: false,
        value: 0
    });
    const [capitalState, setCapitalState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        value: 1,
        stage: 'base',
        choice: null,
        result: 0
    });
    const [toolState, setToolState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        input: '',
        submitted: false,
        useful: false
    });
    const [consumerState, setConsumerState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        open: false,
        explored: false,
        shown: false
    });
    const [researchState, setResearchState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        open: false,
        step: 0,
        conclusion: false
    });
    const [secretLock, setSecretLock] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        dotSequenceFinished: false,
        codeInputActive: false,
        unlockTriggered: false,
        logoClicks: 0,
        codeBuffer: ''
    });
    const dragRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const lineRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const hiddenInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const sync = ()=>setViewport({
                width: window.innerWidth,
                height: window.innerHeight
            });
        sync();
        window.addEventListener('resize', sync);
        return ()=>window.removeEventListener('resize', sync);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const syncRoute = ()=>{
            const nextRoute = window.location.pathname === '/chk9' ? '/chk9' : '/';
            setRoute(nextRoute);
        };
        syncRoute();
        window.addEventListener('popstate', syncRoute);
        return ()=>window.removeEventListener('popstate', syncRoute);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!chk9.complete || secretLock.dotSequenceFinished) return;
        setSecretLock((current)=>({
                ...current,
                dotSequenceFinished: true
            }));
    }, [
        chk9.complete,
        secretLock.dotSequenceFinished
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (route !== '/' || !secretLock.dotSequenceFinished || !secretLock.codeInputActive || secretLock.unlockTriggered) return;
        const focusTimer = window.setTimeout(()=>{
            hiddenInputRef.current?.focus();
        }, 0);
        return ()=>window.clearTimeout(focusTimer);
    }, [
        route,
        secretLock.dotSequenceFinished,
        secretLock.codeInputActive,
        secretLock.unlockTriggered
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (route !== '/' || !secretLock.codeInputActive || secretLock.unlockTriggered) return;
        const handleKeyDown = (event)=>{
            if (event.key === 'Backspace') {
                setSecretLock((current)=>({
                        ...current,
                        codeBuffer: current.codeBuffer.slice(0, -1)
                    }));
                return;
            }
            if (event.key.length !== 1) return;
            const nextBuffer = `${secretLock.codeBuffer}${event.key}`.replace(/\s+/g, '').toUpperCase();
            setSecretLock((current)=>{
                const updated = `${current.codeBuffer}${event.key}`.replace(/\s+/g, '').toUpperCase();
                if (updated === 'THEOFF9') {
                    event.preventDefault();
                    window.history.pushState({}, '', '/chk9');
                    setRoute('/chk9');
                    return {
                        ...current,
                        codeBuffer: updated,
                        codeInputActive: false,
                        unlockTriggered: true
                    };
                }
                return {
                    ...current,
                    codeBuffer: updated
                };
            });
        };
        window.addEventListener('keydown', handleKeyDown);
        return ()=>window.removeEventListener('keydown', handleKeyDown);
    }, [
        route,
        secretLock.codeBuffer,
        secretLock.codeInputActive,
        secretLock.unlockTriggered
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (route !== '/' || !secretLock.dotSequenceFinished || secretLock.unlockTriggered) return;
        const handleLogoClick = ()=>{
            setSecretLock((current)=>{
                if (route !== '/' || !current.dotSequenceFinished || current.unlockTriggered) return current;
                const nextCount = current.logoClicks + 1;
                if (nextCount >= 9) {
                    requestAnimationFrame(()=>hiddenInputRef.current?.focus());
                    return {
                        ...current,
                        logoClicks: nextCount,
                        codeInputActive: true,
                        codeBuffer: ''
                    };
                }
                return {
                    ...current,
                    logoClicks: nextCount
                };
            });
        };
        const logo = document.querySelector('.wordmark');
        if (!logo) return;
        logo.addEventListener('click', handleLogoClick);
        return ()=>logo.removeEventListener('click', handleLogoClick);
    }, [
        route,
        secretLock.dotSequenceFinished,
        secretLock.unlockTriggered
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const timers = Object.entries(DISCOVERY_DELAYS).map(([id, delay])=>{
            const timeout = window.setTimeout(()=>{
                setVisible((current)=>({
                        ...current,
                        [id]: true
                    }));
            }, delay);
            return timeout;
        });
        return ()=>timers.forEach((timeout)=>window.clearTimeout(timeout));
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!chk9.moving || chk9.frozen) return;
        const interval = window.setInterval(()=>{
            setChk9((current)=>{
                const nextValue = current.value + (Math.random() - 0.5) * 1.8;
                const direction = current.choice === 'up' ? 1 : current.choice === 'down' ? -1 : Math.random() > 0.5 ? 1 : -1;
                const drift = direction * (Math.random() * 18 + 6);
                const nextLine = clamp(current.lineX + drift * 0.35, 100, viewport.width - 150);
                return {
                    ...current,
                    lineX: nextLine,
                    value: Number(Math.max(70, Math.min(110, nextValue)).toFixed(2))
                };
            });
        }, 120);
        return ()=>window.clearInterval(interval);
    }, [
        chk9.moving,
        chk9.frozen,
        viewport.width
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!chk9.choice || !chk9.frozen || chk9.complete) return;
        const timer = window.setTimeout(()=>{
            setChk9((current)=>({
                    ...current,
                    complete: true,
                    label: true
                }));
        }, 5000);
        return ()=>window.clearTimeout(timer);
    }, [
        chk9.choice,
        chk9.frozen,
        chk9.complete
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!physicalState.dragging) return;
        const frame = window.requestAnimationFrame(function tick() {
            setPhysicalState((current)=>{
                if (!current.dragging) return current;
                return {
                    ...current,
                    x: clamp(current.x + current.vx, 50, viewport.width - 60),
                    y: clamp(current.y + current.vy, 60, viewport.height - 60),
                    vy: current.vy + 0.3
                };
            });
            window.requestAnimationFrame(tick);
        });
        return ()=>window.cancelAnimationFrame(frame);
    }, [
        physicalState.dragging,
        viewport.width,
        viewport.height
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (capitalState.stage !== 'base') return;
        const timer = window.setTimeout(()=>{
            setCapitalState((current)=>({
                    ...current,
                    stage: 'choice1'
                }));
        }, 1200);
        return ()=>window.clearTimeout(timer);
    }, [
        capitalState.stage
    ]);
    const protectedRegion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            x: viewport.width / 2 - 220,
            y: viewport.height / 2 - 170,
            width: 440,
            height: 260
        }), [
        viewport
    ]);
    const safePosition = (x, y, width = 60, height = 60)=>{
        const centerX = viewport.width / 2;
        const centerY = viewport.height / 2;
        const withinX = Math.abs(x - centerX) < protectedRegion.width / 2 + width * 0.6;
        const withinY = Math.abs(y - centerY) < protectedRegion.height / 2 + height * 0.8;
        return withinX && withinY ? {
            x: clamp(x + 140, 80, viewport.width - 120),
            y: clamp(y + 220, 80, viewport.height - 120)
        } : {
            x,
            y
        };
    };
    const chk9Style = {
        left: `${clamp(70, 40, viewport.width - 260)}px`,
        top: `${clamp(70, 40, viewport.height - 200)}px`
    };
    const aiStyle = {
        left: `${clamp(viewport.width - 210, 120, viewport.width - 80)}px`,
        top: `${clamp(115, 40, viewport.height - 260)}px`
    };
    const capitalStyle = {
        left: `${clamp(220, 70, viewport.width - 180)}px`,
        top: `${clamp(240, 80, viewport.height - 220)}px`
    };
    const toolStyle = {
        left: `${clamp(viewport.width - 520, 420, viewport.width - 180)}px`,
        top: `${clamp(viewport.height * 0.72, 500, viewport.height - 120)}px`
    };
    const researchStyle = {
        left: `${clamp(viewport.width - 350, 120, viewport.width - 180)}px`,
        top: `${clamp(170, 110, viewport.height - 300)}px`
    };
    const consumerStyle = {
        left: `${clamp(140, 80, viewport.width - 220)}px`,
        top: `${clamp(viewport.height - 285, 150, viewport.height - 180)}px`
    };
    const physicalStyle = {
        left: `${clamp(80, 30, viewport.width - 140)}px`,
        top: `${clamp(viewport.height - 180, 180, viewport.height - 90)}px`
    };
    const deadStyle = {
        left: `${clamp(viewport.width - 180, 110, viewport.width - 80)}px`,
        top: `${clamp(viewport.height * 0.75, 330, viewport.height - 90)}px`
    };
    const handleLineClick = ()=>{
        if (chk9.complete) {
            window.location.hash = '#chk9';
            return;
        }
        setChk9((current)=>{
            if (!current.frozen) {
                return {
                    ...current,
                    moving: true,
                    value: 97.42
                };
            }
            return current;
        });
    };
    const handleValueClick = ()=>{
        setChk9((current)=>({
                ...current,
                moving: false,
                frozen: true,
                choice: null
            }));
    };
    const handleTrajectoryClick = (choice)=>{
        setChk9((current)=>({
                ...current,
                choice,
                frozen: true,
                moving: true
            }));
    };
    const handleAiClick = ()=>{
        if (aiState.done) {
            window.location.hash = '#ai';
            return;
        }
        if (aiState.round >= 3) {
            setAiState((current)=>({
                    ...current,
                    expanded: true,
                    done: true
                }));
            return;
        }
        setAiState((current)=>({
                ...current,
                answered: !current.answered,
                round: current.round + 1,
                result: current.result || 'the page is still waiting.'
            }));
    };
    const handleAiInputSubmit = (event)=>{
        event.preventDefault();
        const form = event.currentTarget;
        const input = form.elements.namedItem('answer');
        const value = input?.value?.trim();
        if (!value) return;
        setAiState((current)=>({
                ...current,
                answered: true,
                round: current.round + 1,
                result: value,
                expanded: current.round >= 2
            }));
        form.reset();
    };
    const handlePhysicalPointerDown = (event)=>{
        dragRef.current = {
            x: event.clientX,
            y: event.clientY
        };
        setPhysicalState((current)=>({
                ...current,
                dragging: true
            }));
    };
    const handlePhysicalPointerMove = (event)=>{
        if (!dragRef.current || !physicalState.dragging) return;
        const dx = event.clientX - dragRef.current.x;
        const dy = event.clientY - dragRef.current.y;
        dragRef.current = {
            x: event.clientX,
            y: event.clientY
        };
        setPhysicalState((current)=>({
                ...current,
                x: clamp(current.x + dx * 0.6, 30, viewport.width - 60),
                y: clamp(current.y + dy * 0.6, 30, viewport.height - 60),
                vx: dx * 0.12,
                vy: dy * 0.12
            }));
    };
    const handlePhysicalPointerUp = ()=>{
        if (!physicalState.dragging) return;
        setPhysicalState((current)=>({
                ...current,
                dragging: false,
                throws: current.throws + 1,
                vx: current.vx * 0.7,
                vy: current.vy * 0.7
            }));
        if (physicalState.throws + 1 >= 3) {
            setTimeout(()=>{
                setPhysicalState((current)=>({
                        ...current,
                        unfolded: true
                    }));
            }, 250);
        }
    };
    const handleDeadClick = ()=>{
        setDeadState((current)=>{
            const count = current.count + 1;
            if (count >= 9) {
                return {
                    alive: true,
                    count: 9,
                    value: 1
                };
            }
            return {
                ...current,
                count
            };
        });
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!deadState.alive) return;
        const interval = window.setInterval(()=>{
            setDeadState((current)=>({
                    ...current,
                    value: current.value + 1
                }));
        }, 160);
        return ()=>window.clearInterval(interval);
    }, [
        deadState.alive
    ]);
    const handleCapitalClick = ()=>{
        setCapitalState((current)=>{
            if (current.stage === 'base') {
                return {
                    ...current,
                    stage: 'choice1'
                };
            }
            if (current.stage === 'choice1') {
                return {
                    ...current,
                    stage: 'choice2',
                    choice: 'left'
                };
            }
            if (current.stage === 'choice2') {
                return {
                    ...current,
                    stage: 'final',
                    result: current.value
                };
            }
            return current;
        });
    };
    const handleCapitalChoice = (choice)=>{
        setCapitalState((current)=>{
            const nextValue = current.value * (choice === 'left' ? 2 : 4);
            return {
                value: nextValue,
                stage: current.stage === 'choice1' ? 'choice2' : 'final',
                choice,
                result: current.stage === 'choice2' ? nextValue : current.result
            };
        });
    };
    const handleToolSubmit = (event)=>{
        event.preventDefault();
        const form = event.currentTarget;
        const input = form.elements.namedItem('toolInput');
        const value = input?.value?.trim();
        if (!value) return;
        setToolState({
            input: value,
            submitted: true,
            useful: true
        });
    };
    const handleConsumerClick = ()=>{
        setConsumerState((current)=>({
                ...current,
                open: !current.open,
                explored: true
            }));
    };
    const handleResearchClick = ()=>{
        setResearchState((current)=>({
                open: true,
                step: current.step + 1,
                conclusion: current.step >= 5
            }));
    };
    const handleSecretCodeChange = (event)=>{
        if (route !== '/' || secretLock.unlockTriggered || !secretLock.codeInputActive) return;
        const candidate = event.target.value.replace(/\s+/g, '').toUpperCase();
        if (candidate === 'THEOFF9') {
            event.target.value = '';
            setSecretLock((current)=>({
                    ...current,
                    codeBuffer: candidate,
                    codeInputActive: false,
                    unlockTriggered: true
                }));
            window.history.pushState({}, '', '/chk9');
            setRoute('/chk9');
        }
    };
    if (route === '/chk9') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Chk9Route, {}, void 0, false, {
            fileName: "[project]/src/App.tsx",
            lineNumber: 548,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "site-shell",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "poster",
                "aria-label": "THEOFF9 brand poster",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        className: "wordmark",
                        src: "/image.png",
                        alt: "THEOFF9",
                        width: 200,
                        height: 60
                    }, void 0, false, {
                        fileName: "[project]/src/App.tsx",
                        lineNumber: 554,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "tagline",
                        children: "smthing is being built."
                    }, void 0, false, {
                        fileName: "[project]/src/App.tsx",
                        lineNumber: 555,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 553,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "experiment-layer",
                "aria-live": "polite",
                children: [
                    visible.chk9 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "experiment chk9",
                        style: chk9Style,
                        children: [
                            !chk9.frozen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "line-trigger",
                                onClick: handleLineClick,
                                "aria-label": "CHK9 line experiment",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "market-line"
                                }, void 0, false, {
                                    fileName: "[project]/src/App.tsx",
                                    lineNumber: 563,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 562,
                                columnNumber: 15
                            }, this),
                            chk9.moving && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "value-pill",
                                onClick: handleValueClick,
                                children: chk9.value.toFixed(2)
                            }, void 0, false, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 568,
                                columnNumber: 15
                            }, this),
                            chk9.frozen && !chk9.complete && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "trajectory-panel",
                                children: [
                                    'up',
                                    'down',
                                    'flat'
                                ].map((option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: `trajectory ${option}`,
                                        onClick: ()=>handleTrajectoryClick(option),
                                        "aria-label": option
                                    }, option, false, {
                                        fileName: "[project]/src/App.tsx",
                                        lineNumber: 576,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 574,
                                columnNumber: 15
                            }, this),
                            chk9.choice && chk9.frozen && chk9.complete && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "project-tag",
                                onClick: ()=>window.location.hash = '#chk9',
                                children: "CHK9"
                            }, void 0, false, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 588,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/App.tsx",
                        lineNumber: 560,
                        columnNumber: 11
                    }, this),
                    visible.ai && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "experiment ai",
                        style: aiStyle,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: `ai-square ${aiState.expanded ? 'expanded' : ''}`,
                                onClick: handleAiClick,
                                children: aiState.done ? '02' : 'AI'
                            }, void 0, false, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 597,
                                columnNumber: 13
                            }, this),
                            aiState.round > 0 && !aiState.done && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                className: "ai-form",
                                onSubmit: handleAiInputSubmit,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        name: "answer",
                                        type: "text",
                                        placeholder: "answer",
                                        autoComplete: "off"
                                    }, void 0, false, {
                                        fileName: "[project]/src/App.tsx",
                                        lineNumber: 602,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "submit",
                                        children: "send"
                                    }, void 0, false, {
                                        fileName: "[project]/src/App.tsx",
                                        lineNumber: 603,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 601,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/App.tsx",
                        lineNumber: 596,
                        columnNumber: 11
                    }, this),
                    visible.physical && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `experiment physical ${physicalState.unfolded ? 'unfolded' : ''}`,
                        style: {
                            left: `${physicalState.x}px`,
                            top: `${physicalState.y}px`
                        },
                        onPointerDown: handlePhysicalPointerDown,
                        onPointerMove: handlePhysicalPointerMove,
                        onPointerUp: handlePhysicalPointerUp,
                        onPointerLeave: handlePhysicalPointerUp,
                        children: physicalState.unfolded ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "prototype-mark",
                            children: "03"
                        }, void 0, false, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 621,
                            columnNumber: 39
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "physical-object"
                        }, void 0, false, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 621,
                            columnNumber: 84
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/App.tsx",
                        lineNumber: 610,
                        columnNumber: 11
                    }, this),
                    visible.dead && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "experiment dead",
                        style: deadStyle,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: `dead-box ${deadState.alive ? 'alive' : ''}`,
                                onClick: handleDeadClick,
                                children: deadState.alive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: deadState.value
                                }, void 0, false, {
                                    fileName: "[project]/src/App.tsx",
                                    lineNumber: 628,
                                    columnNumber: 34
                                }, this) : '□'
                            }, void 0, false, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 627,
                                columnNumber: 13
                            }, this),
                            deadState.alive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "project-tag dead-tag",
                                onClick: ()=>window.location.hash = '#04',
                                children: "04"
                            }, void 0, false, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 631,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/App.tsx",
                        lineNumber: 626,
                        columnNumber: 11
                    }, this),
                    visible.capital && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "experiment capital",
                        style: capitalStyle,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "capital-pill",
                                onClick: handleCapitalClick,
                                children: capitalState.stage === 'base' ? '₹1' : capitalState.stage === 'choice1' ? '₹2' : capitalState.stage === 'choice2' ? 'choose' : `₹${capitalState.result}`
                            }, void 0, false, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 640,
                                columnNumber: 13
                            }, this),
                            capitalState.stage === 'choice1' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "capital-choice-row",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "capital-choice left",
                                        onClick: ()=>handleCapitalChoice('left'),
                                        children: "A"
                                    }, void 0, false, {
                                        fileName: "[project]/src/App.tsx",
                                        lineNumber: 645,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "capital-choice right",
                                        onClick: ()=>handleCapitalChoice('right'),
                                        children: "B"
                                    }, void 0, false, {
                                        fileName: "[project]/src/App.tsx",
                                        lineNumber: 646,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 644,
                                columnNumber: 15
                            }, this),
                            capitalState.stage === 'final' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "project-tag",
                                children: "05"
                            }, void 0, false, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 649,
                                columnNumber: 48
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/App.tsx",
                        lineNumber: 639,
                        columnNumber: 11
                    }, this),
                    visible.tool && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "experiment tool",
                        style: toolStyle,
                        children: !toolState.submitted ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                            onSubmit: handleToolSubmit,
                            className: "tool-form",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    htmlFor: "toolInput",
                                    children: "paste anything"
                                }, void 0, false, {
                                    fileName: "[project]/src/App.tsx",
                                    lineNumber: 657,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    id: "toolInput",
                                    name: "toolInput",
                                    type: "text",
                                    autoComplete: "off"
                                }, void 0, false, {
                                    fileName: "[project]/src/App.tsx",
                                    lineNumber: 658,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "submit",
                                    children: "submit"
                                }, void 0, false, {
                                    fileName: "[project]/src/App.tsx",
                                    lineNumber: 659,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 656,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "tool-output",
                            onClick: ()=>window.location.hash = '#tool',
                            children: toolState.useful ? '06' : 'tool'
                        }, void 0, false, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 662,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/App.tsx",
                        lineNumber: 654,
                        columnNumber: 11
                    }, this),
                    visible.consumer && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "experiment consumer",
                        style: consumerStyle,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: `package ${consumerState.open ? 'open' : ''}`,
                            onClick: handleConsumerClick,
                            children: consumerState.open ? '07' : 'package'
                        }, void 0, false, {
                            fileName: "[project]/src/App.tsx",
                            lineNumber: 671,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/App.tsx",
                        lineNumber: 670,
                        columnNumber: 11
                    }, this),
                    visible.research && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "experiment research",
                        style: researchStyle,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "question-mark",
                                onClick: handleResearchClick,
                                children: researchState.conclusion ? '08' : '?'
                            }, void 0, false, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 679,
                                columnNumber: 13
                            }, this),
                            researchState.open && !researchState.conclusion && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "research-evidence",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "WHY DOES"
                                    }, void 0, false, {
                                        fileName: "[project]/src/App.tsx",
                                        lineNumber: 684,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: researchState.step
                                    }, void 0, false, {
                                        fileName: "[project]/src/App.tsx",
                                        lineNumber: 685,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "HAPPEN?"
                                    }, void 0, false, {
                                        fileName: "[project]/src/App.tsx",
                                        lineNumber: 686,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/App.tsx",
                                lineNumber: 683,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/App.tsx",
                        lineNumber: 678,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 558,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                ref: hiddenInputRef,
                type: "text",
                className: "secret-input",
                "aria-label": "hidden unlock input",
                autoComplete: "off",
                autoCapitalize: "characters",
                spellCheck: false,
                inputMode: "text",
                onChange: handleSecretCodeChange,
                onBlur: ()=>{
                    if (route === '/' && secretLock.codeInputActive && !secretLock.unlockTriggered) {
                        hiddenInputRef.current?.focus();
                    }
                }
            }, void 0, false, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 693,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/App.tsx",
        lineNumber: 552,
        columnNumber: 5
    }, this);
}
const __TURBOPACK__default__export__ = App;
}),
"[project]/src/app/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HomePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$App$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/App.tsx [app-ssr] (ecmascript)");
'use client';
;
;
function HomePage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$App$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Chk9Route"], {}, void 0, false, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 6,
        columnNumber: 10
    }, this);
}
}),
];

//# sourceMappingURL=_0o1ih_xhx32jj._.js.map