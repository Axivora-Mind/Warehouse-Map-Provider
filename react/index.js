'use strict';
/* React component for the warehouse map.
 *   import { WarehouseView } from '@axivora-mind/warehouse-map/react';
 *   <WarehouseView baseUrl="http://127.0.0.1:5173" warehouse="W1" theme="auto" onBayClick={b => console.log(b.code)} />
 * It needs React 17+ (peer dependency). No JSX / build step is needed for this file. */
var React = require('react');
var WarehouseMap = require('../src/warehouse-map.js');

function WarehouseView(props) {
  var host = React.useRef(null), mapRef = React.useRef(null), latest = React.useRef(props);
  latest.current = props;                                    // callbacks are read at call time, so they never cause a remount

  React.useEffect(function () {                              // mount once per server + warehouse
    var dead = false, p = latest.current;
    WarehouseMap.mount(host.current, Object.assign({
      baseUrl: p.baseUrl || '', warehouse: p.warehouse, theme: p.theme, show: p.show,
      colorMode: p.colorMode, entities: p.entities, routeLine: p.routeLine, drive: p.drive, driveViewM: p.driveViewM, driveTilt: p.driveTilt, driveCamera: p.driveCamera, voice: p.voice, voiceLang: p.voiceLang, voiceGender: p.voiceGender, voiceName: p.voiceName, view: p.view, unit: p.unit, autoDrive: p.autoDrive, pickCard: p.pickCard, pickPost: p.pickPost, apiKey: p.apiKey
    }, p.options || {})).then(function (m) {
      if (dead) { m.destroy(); return; }
      mapRef.current = m;
      m.on('bayclick', function (b) { var f = latest.current.onBayClick; if (f) f(b); });
      m.on('warehouse', function (c) { var f = latest.current.onWarehouseChange; if (f) f(c); });
      m.on('theme', function (t) { var f = latest.current.onThemeChange; if (f) f(t); });
      m.on('live', function (s) { var f = latest.current.onLive; if (f) f(s); });
      m.on('select', function (r) { var f = latest.current.onSelect; if (f) f(r); });
      m.on('picked', function (r) { var f = latest.current.onPicked; if (f) f(r); });
      m.on('pickresult', function (r) { var f = latest.current.onPickResult; if (f) f(r); });
      m.on('drive', function (on) { var f = latest.current.onDrive; if (f) f(on); });
      if (latest.current.onReady) latest.current.onReady(m);
    }).catch(function (e) { var f = latest.current.onError; if (f) f(e); else console.error(e); });
    return function () { dead = true; if (mapRef.current) { mapRef.current.destroy(); mapRef.current = null; } };
  }, [props.baseUrl, props.warehouse]);

  React.useEffect(function () { if (mapRef.current && props.theme) mapRef.current.setTheme(props.theme); }, [props.theme]);
  React.useEffect(function () { if (mapRef.current && props.show) mapRef.current.setShow(props.show); }, [JSON.stringify(props.show || {})]);
  React.useEffect(function () { if (mapRef.current && props.colorMode) mapRef.current.setColorMode(props.colorMode); }, [props.colorMode]);
  React.useEffect(function () { if (mapRef.current && (props.routeLine !== undefined || props.drive !== undefined || props.driveTilt !== undefined || props.voice !== undefined)) { var nv = { routeLine: props.routeLine === undefined ? true : props.routeLine, drive: props.drive === undefined ? true : props.drive }; if (props.driveTilt !== undefined) nv.driveTilt = props.driveTilt; if (props.voice !== undefined) nv.voice = props.voice; mapRef.current.setNavigation(nv); } }, [JSON.stringify(props.routeLine), JSON.stringify(props.drive), props.driveTilt, props.voice]);
  React.useEffect(function () { if (mapRef.current && props.entities) mapRef.current.setEntityMode(props.entities); }, [props.entities]);

  return React.createElement('div', {
    ref: host, className: props.className,
    style: Object.assign({ width: '100%', height: '100%', minHeight: 320 }, props.style)
  });
}

exports.WarehouseView = WarehouseView;
exports.WarehouseMap = WarehouseMap;
exports.default = WarehouseView;
