//region block: polyfills
(function () {
  if (typeof globalThis === 'object')
    return;
  Object.defineProperty(Object.prototype, '__magic__', {get: function () {
    return this;
  }, configurable: true});
  __magic__.globalThis = __magic__;
  delete Object.prototype.__magic__;
}());
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.sort === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'sort', {value: function (compareFunction) {
      compareFunction = compareFunction || function (a, b) {
        if (a < b)
          return -1;
        if (a > b)
          return 1;
        if (a === b) {
          if (a !== 0)
            return 0;
          var ia = 1 / a;
          return ia === 1 / b ? 0 : ia < 0 ? -1 : 1;
        }
        return a !== a ? b !== b ? 0 : 1 : -1;
      };
      return Array.prototype.sort.call(this, compareFunction || totalOrderComparator);
    }});
  }
});
if (typeof Math.clz32 === 'undefined') {
  Math.clz32 = function (log, LN2) {
    return function (x) {
      var asUint = x >>> 0;
      if (asUint === 0) {
        return 32;
      }
      return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
    };
  }(Math.log, Math.LN2);
}
if (typeof Math.hypot === 'undefined') {
  Math.hypot = function () {
    var y = 0;
    var length = arguments.length;
    for (var i = 0; i < length; i++) {
      if (arguments[i] === Infinity || arguments[i] === -Infinity) {
        return Infinity;
      }
      y += arguments[i] * arguments[i];
    }
    return Math.sqrt(y);
  };
}
if (typeof String.prototype.startsWith === 'undefined') {
  Object.defineProperty(String.prototype, 'startsWith', {value: function (searchString, position) {
    position = position || 0;
    return this.lastIndexOf(searchString, position) === position;
  }});
}
//endregion
(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports'], factory);
  else if (typeof exports === 'object')
    factory(module.exports);
  else
    globalThis['SandBusBeach:web'] = factory(typeof globalThis['SandBusBeach:web'] === 'undefined' ? {} : globalThis['SandBusBeach:web']);
}(function (_) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var isView = ArrayBuffer.isView;
  var clz32 = Math.clz32;
  var hypot = Math.hypot;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(CharSequence, 'CharSequence');
  initMetadataForInterface(Comparable, 'Comparable');
  initMetadataForClass(Number_0, 'Number');
  initMetadataForClass(asIterable$$inlined$Iterable$1);
  initMetadataForCompanion(Companion);
  initMetadataForClass(Char, 'Char', VOID, VOID, [Comparable]);
  initMetadataForInterface(Collection, 'Collection');
  initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
  initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
  initMetadataForInterface(Entry, 'Entry');
  initMetadataForInterface(KtMap, 'Map');
  initMetadataForCompanion(Companion_0);
  initMetadataForClass(Enum, 'Enum', VOID, VOID, [Comparable]);
  initMetadataForCompanion(Companion_1);
  initMetadataForClass(Long, 'Long', VOID, Number_0, [Comparable]);
  initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
  initMetadataForClass(arrayIterator$1);
  initMetadataForObject(Digit, 'Digit');
  initMetadataForInterface(Comparator, 'Comparator');
  initMetadataForObject(Unit, 'Unit');
  initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
  initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [Collection]);
  initMetadataForClass(IteratorImpl, 'IteratorImpl');
  initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [KtList, Collection]);
  initMetadataForClass(SubList, 'SubList', VOID, AbstractMutableList);
  initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
  initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [KtMap]);
  initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [KtSet, Collection]);
  initMetadataForCompanion(Companion_2);
  initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [KtList, Collection]);
  initMetadataForClass(HashMap, 'HashMap', HashMap_init_$Create$, AbstractMutableMap, [KtMap]);
  initMetadataForClass(HashMapKeys, 'HashMapKeys', VOID, AbstractMutableSet, [KtSet, Collection]);
  initMetadataForClass(HashMapValues, 'HashMapValues', VOID, AbstractMutableCollection, [Collection]);
  initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [KtSet, Collection]);
  initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
  initMetadataForClass(HashMapKeysDefault$iterator$1);
  initMetadataForClass(HashMapKeysDefault, 'HashMapKeysDefault', VOID, AbstractMutableSet);
  initMetadataForClass(HashMapValuesDefault$iterator$1);
  initMetadataForClass(HashMapValuesDefault, 'HashMapValuesDefault', VOID, AbstractMutableCollection);
  initMetadataForClass(HashSet, 'HashSet', HashSet_init_$Create$, AbstractMutableSet, [KtSet, Collection]);
  initMetadataForCompanion(Companion_3);
  initMetadataForClass(Itr, 'Itr');
  initMetadataForClass(KeysItr, 'KeysItr', VOID, Itr);
  initMetadataForClass(ValuesItr, 'ValuesItr', VOID, Itr);
  initMetadataForClass(EntriesItr, 'EntriesItr', VOID, Itr);
  initMetadataForClass(EntryRef, 'EntryRef', VOID, VOID, [Entry]);
  function containsAllEntries(m) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(m, Collection)) {
        tmp = m.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = m.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var entry = element;
        var tmp_0;
        if (!(entry == null) ? isInterface(entry, Entry) : false) {
          tmp_0 = this.g6(entry);
        } else {
          tmp_0 = false;
        }
        if (!tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  initMetadataForInterface(InternalMap, 'InternalMap');
  initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap_init_$Create$, VOID, [InternalMap]);
  initMetadataForClass(LinkedHashMap, 'LinkedHashMap', LinkedHashMap_init_$Create$, HashMap, [KtMap]);
  initMetadataForClass(LinkedHashSet, 'LinkedHashSet', LinkedHashSet_init_$Create$, HashSet, [KtSet, Collection]);
  initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
  initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
  initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
  initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
  initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
  initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
  initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException_init_$Create$, RuntimeException);
  initMetadataForClass(UninitializedPropertyAccessException, 'UninitializedPropertyAccessException', UninitializedPropertyAccessException_init_$Create$, RuntimeException);
  initMetadataForClass(NumberFormatException, 'NumberFormatException', NumberFormatException_init_$Create$, IllegalArgumentException);
  initMetadataForClass(Error_0, 'Error', Error_init_$Create$, Error);
  initMetadataForClass(AssertionError, 'AssertionError', AssertionError_init_$Create$, Error_0);
  initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException_init_$Create$, RuntimeException);
  initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
  initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
  initMetadataForClass(KClassImpl, 'KClassImpl');
  initMetadataForClass(PrimitiveKClassImpl, 'PrimitiveKClassImpl', VOID, KClassImpl);
  initMetadataForObject(NothingKClassImpl, 'NothingKClassImpl', VOID, KClassImpl);
  initMetadataForInterface(KProperty0, 'KProperty0');
  initMetadataForInterface(KProperty1, 'KProperty1');
  initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_0, VOID, [CharSequence]);
  initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(DurationUnit, 'DurationUnit', VOID, Enum);
  initMetadataForObject(MonotonicTimeSource, 'MonotonicTimeSource');
  initMetadataForClass(Reading, 'Reading');
  initMetadataForClass(HrTimeSource, 'HrTimeSource');
  initMetadataForClass(PerformanceTimeSource, 'PerformanceTimeSource');
  initMetadataForObject(DateNowTimeSource, 'DateNowTimeSource');
  initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
  initMetadataForCompanion(Companion_4);
  initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [KtList]);
  initMetadataForClass(AbstractMap$values$1$iterator$1);
  initMetadataForCompanion(Companion_5);
  initMetadataForClass(AbstractMap$values$1, VOID, VOID, AbstractCollection);
  initMetadataForCompanion(Companion_6);
  initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList]);
  initMetadataForObject(EmptyIterator, 'EmptyIterator');
  initMetadataForClass(ArrayAsCollection, 'ArrayAsCollection', VOID, VOID, [Collection]);
  initMetadataForInterface(MapWithDefault, 'MapWithDefault', VOID, VOID, [KtMap]);
  initMetadataForClass(IntIterator, 'IntIterator');
  initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
  initMetadataForObject(NaturalOrderComparator, 'NaturalOrderComparator', VOID, VOID, [Comparator]);
  initMetadataForClass(EnumEntriesList, 'EnumEntriesList', VOID, AbstractList, [KtList]);
  initMetadataForClass(Random, 'Random');
  initMetadataForObject(Default, 'Default', VOID, Random);
  initMetadataForCompanion(Companion_7);
  initMetadataForClass(XorWowRandom, 'XorWowRandom', VOID, Random);
  initMetadataForCompanion(Companion_8);
  initMetadataForClass(IntProgression, 'IntProgression');
  initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression);
  initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
  initMetadataForCompanion(Companion_9);
  initMetadataForClass(DelimitedRangesSequence$iterator$1);
  initMetadataForClass(DelimitedRangesSequence, 'DelimitedRangesSequence');
  initMetadataForCompanion(Companion_10);
  initMetadataForClass(Duration, 'Duration', VOID, VOID, [Comparable]);
  function compareTo(other) {
    return Duration__compareTo_impl_pchp0f(this.y9(other), Companion_getInstance_10().n7_1);
  }
  initMetadataForInterface(ComparableTimeMark, 'ComparableTimeMark', VOID, VOID, [Comparable]);
  initMetadataForClass(ValueTimeMark, 'ValueTimeMark', VOID, VOID, [ComparableTimeMark]);
  initMetadataForObject(Monotonic, 'Monotonic');
  initMetadataForClass(UnsafeLazyImpl, 'UnsafeLazyImpl');
  initMetadataForObject(UNINITIALIZED_VALUE, 'UNINITIALIZED_VALUE');
  initMetadataForClass(Pair, 'Pair');
  initMetadataForCompanion(Companion_11);
  initMetadataForClass(Game, 'Game');
  initMetadataForClass(Hud, 'Hud', Hud);
  initMetadataForClass(Phase, 'Phase', VOID, Enum);
  initMetadataForClass(Note, 'Note', VOID, Enum);
  initMetadataForCompanion(Companion_12);
  initMetadataForClass(Steady, 'Steady', Steady);
  initMetadataForObject(Pace, 'Pace');
  initMetadataForClass(Gift, 'Gift');
  initMetadataForClass(Tool, 'Tool', VOID, Enum);
  initMetadataForClass(Save, 'Save');
  initMetadataForClass(Mode, 'Mode', VOID, Enum);
  initMetadataForClass(StreakDay, 'StreakDay');
  initMetadataForClass(Day, 'Day');
  initMetadataForObject(Almanac, 'Almanac');
  initMetadataForClass(Air, 'Air');
  initMetadataForObject(Daylight, 'Daylight');
  initMetadataForClass(Sky, 'Sky');
  initMetadataForClass(Pool, 'Pool');
  initMetadataForObject(Floor, 'Floor');
  initMetadataForCompanion(Companion_13);
  initMetadataForClass(Fx, 'Fx', Fx);
  initMetadataForObject(Glyphs, 'Glyphs');
  function image$default(name, mirror, $super) {
    mirror = mirror === VOID ? false : mirror;
    return $super === VOID ? this.ox(name, mirror) : $super.ox.call(this, name, mirror);
  }
  initMetadataForInterface(Gpu, 'Gpu');
  initMetadataForClass(Blend, 'Blend', VOID, Enum);
  initMetadataForClass(Cull, 'Cull', VOID, Enum);
  initMetadataForClass(Program, 'Program');
  initMetadataForCompanion(Companion_14);
  initMetadataForClass(Shape, 'Shape');
  initMetadataForClass(Batch, 'Batch');
  initMetadataForObject(M4, 'M4');
  initMetadataForClass(Look, 'Look');
  initMetadataForCompanion(Companion_15);
  initMetadataForClass(Relief, 'Relief', Relief);
  initMetadataForClass(Set, 'Set');
  initMetadataForCompanion(Companion_16);
  initMetadataForClass(Scene, 'Scene');
  initMetadataForClass(Board, 'Board');
  initMetadataForClass(Lanes, 'Lanes');
  initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(Bots$solve$Node, 'Node');
  initMetadataForObject(Bots, 'Bots');
  initMetadataForClass(Trip, 'Trip', VOID, Enum);
  initMetadataForCompanion(Companion_17);
  function get_crest() {
    return null;
  }
  initMetadataForInterface(Play, 'Play');
  initMetadataForClass(DropPlay, 'DropPlay', VOID, VOID, [Play]);
  initMetadataForClass(SplittableRandom, 'SplittableRandom');
  initMetadataForClass(ByteReader, 'ByteReader');
  initMetadataForClass(State, 'State', VOID, Enum);
  initMetadataForClass(Run, 'Run', Run);
  initMetadataForClass(Job, 'Job');
  initMetadataForClass(Tap, 'Tap', VOID, Enum);
  initMetadataForCompanion(Companion_18);
  initMetadataForClass(sam$kotlin_Comparator$0_1, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(sam$kotlin_Comparator$0_2, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(LotPlay, 'LotPlay', VOID, VOID, [Play]);
  initMetadataForObject(Yard, 'Yard');
  initMetadataForCompanion(Companion_19);
  initMetadataForClass(Level, 'Level');
  initMetadataForObject(Pack, 'Pack');
  initMetadataForClass(Vehicle, 'Vehicle');
  initMetadataForClass(Size, 'Size', VOID, Enum);
  initMetadataForClass(Depot, 'Depot');
  initMetadataForClass(Pane, 'Pane');
  initMetadataForCompanion(Companion_20);
  initMetadataForClass(Grains, 'Grains', Grains);
  initMetadataForClass(Load, 'Load');
  initMetadataForClass(PitSpec, 'PitSpec');
  initMetadataForCompanion(Companion_21);
  initMetadataForClass(PitGame, 'PitGame');
  initMetadataForObject(PitBots, 'PitBots');
  initMetadataForCompanion(Companion_22);
  initMetadataForClass(Pit, 'Pit', Pit_init_$Create$);
  initMetadataForCompanion(Companion_23);
  initMetadataForClass(SandLog, 'SandLog', SandLog);
  initMetadataForCompanion(Companion_24);
  initMetadataForClass(Sand, 'Sand');
  initMetadataForClass(Trip_0, 'Trip');
  initMetadataForClass(Path, 'Path');
  initMetadataForCompanion(Companion_25);
  initMetadataForClass(sam$kotlin_Comparator$0_3, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(Traffic, 'Traffic', Traffic);
  initMetadataForClass(Body, 'Body');
  initMetadataForCompanion(Companion_26);
  initMetadataForClass(Leg, 'Leg');
  initMetadataForClass(Cue, 'Cue', VOID, Enum);
  initMetadataForClass(Cues, 'Cues', Cues);
  initMetadataForCompanion(Companion_27);
  initMetadataForClass(Car, 'Car');
  initMetadataForCompanion(Companion_28);
  initMetadataForClass(Track, 'Track');
  initMetadataForObject(Ease, 'Ease');
  initMetadataForClass(Kept, 'Kept');
  initMetadataForClass(run$host$1);
  initMetadataForClass(Mesh, 'Mesh');
  initMetadataForClass(WebGpu, 'WebGpu', VOID, VOID, [Gpu]);
  //endregion
  function CharSequence() {
  }
  function Comparable() {
  }
  function Number_0() {
  }
  function throwUninitializedPropertyAccessException(name) {
    throw UninitializedPropertyAccessException_init_$Create$_0('lateinit property ' + name + ' has not been initialized');
  }
  function get_indices(_this__u8e3s4) {
    return new IntRange(0, get_lastIndex(_this__u8e3s4));
  }
  function indexOf(_this__u8e3s4, element) {
    if (element == null) {
      var inductionVariable = 0;
      var last = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (_this__u8e3s4[index] == null) {
            return index;
          }
        }
         while (inductionVariable <= last);
    } else {
      var inductionVariable_0 = 0;
      var last_0 = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals(element, _this__u8e3s4[index_0])) {
            return index_0;
          }
        }
         while (inductionVariable_0 <= last_0);
    }
    return -1;
  }
  function contains(_this__u8e3s4, element) {
    return indexOf_0(_this__u8e3s4, element) >= 0;
  }
  function get_lastIndex(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function indexOf_0(_this__u8e3s4, element) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (element === _this__u8e3s4[index]) {
          return index;
        }
      }
       while (inductionVariable <= last);
    return -1;
  }
  function get_lastIndex_0(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.e(prefix);
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    $l$loop: while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      count = count + 1 | 0;
      if (count > 1) {
        buffer.e(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.e(truncated);
    }
    buffer.e(postfix);
    return buffer;
  }
  function reversed(_this__u8e3s4) {
    // Inline function 'kotlin.collections.isEmpty' call
    if (_this__u8e3s4.length === 0)
      return emptyList();
    var list = toMutableList(_this__u8e3s4);
    reverse(list);
    return list;
  }
  function toMutableList(_this__u8e3s4) {
    return ArrayList_init_$Create$_1(asCollection(_this__u8e3s4));
  }
  function sortedArray(_this__u8e3s4) {
    // Inline function 'kotlin.collections.isEmpty' call
    if (_this__u8e3s4.length === 0)
      return _this__u8e3s4;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.apply' call
    var this_0 = _this__u8e3s4.slice();
    sort_0(this_0);
    return this_0;
  }
  function average(_this__u8e3s4) {
    var sum = 0.0;
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      sum = sum + element;
      count = count + 1 | 0;
    }
    return count === 0 ? NaN : sum / count;
  }
  function last(_this__u8e3s4) {
    // Inline function 'kotlin.collections.isEmpty' call
    if (_this__u8e3s4.length === 0)
      throw NoSuchElementException_init_$Create$_0('Array is empty.');
    return _this__u8e3s4[get_lastIndex_0(_this__u8e3s4)];
  }
  function firstOrNull(_this__u8e3s4) {
    var tmp;
    // Inline function 'kotlin.collections.isEmpty' call
    if (_this__u8e3s4.length === 0) {
      tmp = null;
    } else {
      tmp = _this__u8e3s4[0];
    }
    return tmp;
  }
  function toSet(_this__u8e3s4) {
    switch (_this__u8e3s4.length) {
      case 0:
        return emptySet();
      case 1:
        return setOf(_this__u8e3s4[0]);
      default:
        return toCollection(_this__u8e3s4, LinkedHashSet_init_$Create$_1(mapCapacity(_this__u8e3s4.length)));
    }
  }
  function single(_this__u8e3s4) {
    var tmp;
    switch (_this__u8e3s4.length) {
      case 0:
        throw NoSuchElementException_init_$Create$_0('Array is empty.');
      case 1:
        tmp = _this__u8e3s4[0];
        break;
      default:
        throw IllegalArgumentException_init_$Create$_0('Array has more than one element.');
    }
    return tmp;
  }
  function toCollection(_this__u8e3s4, destination) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var item = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      destination.f(item);
    }
    return destination;
  }
  function getOrNull(_this__u8e3s4, index) {
    return (0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false) ? _this__u8e3s4[index] : null;
  }
  function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.e(prefix);
    var count = 0;
    var _iterator__ex2g4s = _this__u8e3s4.g();
    $l$loop: while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      count = count + 1 | 0;
      if (count > 1) {
        buffer.e(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.e(truncated);
    }
    buffer.e(postfix);
    return buffer;
  }
  function plus(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection)) {
      var result = ArrayList_init_$Create$_0(_this__u8e3s4.j() + elements.j() | 0);
      result.n(_this__u8e3s4);
      result.n(elements);
      return result;
    } else {
      var result_0 = ArrayList_init_$Create$_1(_this__u8e3s4);
      addAll(result_0, elements);
      return result_0;
    }
  }
  function plus_0(_this__u8e3s4, elements) {
    var result = ArrayList_init_$Create$_0(_this__u8e3s4.j() + elements.length | 0);
    result.n(_this__u8e3s4);
    addAll_0(result, elements);
    return result;
  }
  function plus_1(_this__u8e3s4, element) {
    var result = ArrayList_init_$Create$_0(_this__u8e3s4.j() + 1 | 0);
    result.n(_this__u8e3s4);
    result.f(element);
    return result;
  }
  function min(_this__u8e3s4) {
    var iterator = _this__u8e3s4.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var min = iterator.i();
    while (iterator.h()) {
      var e = iterator.i();
      // Inline function 'kotlin.comparisons.minOf' call
      var a = min;
      min = Math.min(a, e);
    }
    return min;
  }
  function getOrNull_0(_this__u8e3s4, index) {
    return (0 <= index ? index < _this__u8e3s4.j() : false) ? _this__u8e3s4.o(index) : null;
  }
  function toList(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      var tmp;
      switch (_this__u8e3s4.j()) {
        case 0:
          tmp = emptyList();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.o(0);
          } else {
            tmp_0 = _this__u8e3s4.g().i();
          }

          tmp = listOf(tmp_0);
          break;
        default:
          tmp = toMutableList_0(_this__u8e3s4);
          break;
      }
      return tmp;
    }
    return optimizeReadOnlyList(toMutableList_1(_this__u8e3s4));
  }
  function distinct(_this__u8e3s4) {
    return toList(toMutableSet(_this__u8e3s4));
  }
  function firstOrNull_0(_this__u8e3s4) {
    return _this__u8e3s4.p() ? null : _this__u8e3s4.o(0);
  }
  function sorted(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      if (_this__u8e3s4.j() <= 1)
        return toList(_this__u8e3s4);
      // Inline function 'kotlin.collections.toTypedArray' call
      var tmp = copyToArray(_this__u8e3s4);
      // Inline function 'kotlin.apply' call
      var this_0 = isArray(tmp) ? tmp : THROW_CCE();
      sort(this_0);
      return asList(this_0);
    }
    // Inline function 'kotlin.apply' call
    var this_1 = toMutableList_1(_this__u8e3s4);
    sort_1(this_1);
    return this_1;
  }
  function toIntArray(_this__u8e3s4) {
    var result = new Int32Array(_this__u8e3s4.j());
    var index = 0;
    var _iterator__ex2g4s = _this__u8e3s4.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      result[_unary__edvuaz] = element;
    }
    return result;
  }
  function take(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return emptyList();
    if (isInterface(_this__u8e3s4, Collection)) {
      if (n >= _this__u8e3s4.j())
        return toList(_this__u8e3s4);
      if (n === 1)
        return listOf(first(_this__u8e3s4));
    }
    var count = 0;
    var list = ArrayList_init_$Create$_0(n);
    var _iterator__ex2g4s = _this__u8e3s4.g();
    $l$loop: while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      list.f(item);
      count = count + 1 | 0;
      if (count === n)
        break $l$loop;
    }
    return optimizeReadOnlyList(list);
  }
  function toFloatArray(_this__u8e3s4) {
    var result = new Float32Array(_this__u8e3s4.j());
    var index = 0;
    var _iterator__ex2g4s = _this__u8e3s4.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      result[_unary__edvuaz] = element;
    }
    return result;
  }
  function reversed_0(_this__u8e3s4) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.j() <= 1;
    } else {
      tmp = false;
    }
    if (tmp)
      return toList(_this__u8e3s4);
    var list = toMutableList_1(_this__u8e3s4);
    reverse(list);
    return list;
  }
  function toMutableList_0(_this__u8e3s4) {
    return ArrayList_init_$Create$_1(_this__u8e3s4);
  }
  function toMutableList_1(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection))
      return toMutableList_0(_this__u8e3s4);
    return toCollection_0(_this__u8e3s4, ArrayList_init_$Create$());
  }
  function toMutableSet(_this__u8e3s4) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = LinkedHashSet_init_$Create$_0(_this__u8e3s4);
    } else {
      tmp = toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$());
    }
    return tmp;
  }
  function sortedWith(_this__u8e3s4, comparator) {
    if (isInterface(_this__u8e3s4, Collection)) {
      if (_this__u8e3s4.j() <= 1)
        return toList(_this__u8e3s4);
      // Inline function 'kotlin.collections.toTypedArray' call
      var tmp = copyToArray(_this__u8e3s4);
      // Inline function 'kotlin.apply' call
      var this_0 = isArray(tmp) ? tmp : THROW_CCE();
      sortWith(this_0, comparator);
      return asList(this_0);
    }
    // Inline function 'kotlin.apply' call
    var this_1 = toMutableList_1(_this__u8e3s4);
    sortWith_0(this_1, comparator);
    return this_1;
  }
  function first(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return first_0(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.g();
      if (!iterator.h())
        throw NoSuchElementException_init_$Create$_0('Collection is empty.');
      return iterator.i();
    }
  }
  function toCollection_0(_this__u8e3s4, destination) {
    var _iterator__ex2g4s = _this__u8e3s4.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      destination.f(item);
    }
    return destination;
  }
  function first_0(_this__u8e3s4) {
    if (_this__u8e3s4.p())
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.o(0);
  }
  function shuffle(_this__u8e3s4, random) {
    var inductionVariable = get_lastIndex_1(_this__u8e3s4);
    if (1 <= inductionVariable)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        var j = random.q(i + 1 | 0);
        _this__u8e3s4.r(j, _this__u8e3s4.r(i, _this__u8e3s4.o(j)));
      }
       while (1 <= inductionVariable);
  }
  function until(_this__u8e3s4, to) {
    if (to <= -2147483648)
      return Companion_getInstance_8().s_1;
    return numberRangeToNumber(_this__u8e3s4, to - 1 | 0);
  }
  function downTo(_this__u8e3s4, to) {
    return Companion_instance_9.t(_this__u8e3s4, to, -1);
  }
  function coerceAtMost(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function coerceAtLeast(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function coerceAtLeast_0(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceIn_0(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceAtMost_0(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function coerceIn_1(_this__u8e3s4, minimumValue, maximumValue) {
    if (compare(minimumValue, maximumValue) > 0)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue.toString() + ' is less than minimum ' + minimumValue.toString() + '.');
    if (compare(_this__u8e3s4, minimumValue) < 0)
      return minimumValue;
    if (compare(_this__u8e3s4, maximumValue) > 0)
      return maximumValue;
    return _this__u8e3s4;
  }
  function asIterable(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new asIterable$$inlined$Iterable$1(_this__u8e3s4);
  }
  function asIterable$$inlined$Iterable$1($this_asIterable) {
    this.u_1 = $this_asIterable;
  }
  protoOf(asIterable$$inlined$Iterable$1).g = function () {
    return this.u_1.g();
  };
  function getOrNull_1(_this__u8e3s4, index) {
    return (0 <= index ? index <= (charSequenceLength(_this__u8e3s4) - 1 | 0) : false) ? charSequenceGet(_this__u8e3s4, index) : null;
  }
  function minOf(a, b) {
    var tmp;
    // Inline function 'kotlin.UInt.compareTo' call
    if (uintCompare(_UInt___get_data__impl__f0vqqw(a), _UInt___get_data__impl__f0vqqw(b)) <= 0) {
      tmp = a;
    } else {
      tmp = b;
    }
    return tmp;
  }
  function _Char___init__impl__6a9atx(value) {
    return value;
  }
  function _get_value__a43j40($this) {
    return $this;
  }
  function _Char___init__impl__6a9atx_0(code) {
    // Inline function 'kotlin.UShort.toInt' call
    var tmp$ret$0 = _UShort___get_data__impl__g0245(code) & 65535;
    return _Char___init__impl__6a9atx(tmp$ret$0);
  }
  function Char__compareTo_impl_ypi4mb($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__compareTo_impl_ypi4mb_0($this, other) {
    return Char__compareTo_impl_ypi4mb($this.v_1, other instanceof Char ? other.v_1 : THROW_CCE());
  }
  function Char__plus_impl_qi7pgj($this, other) {
    return numberToChar(_get_value__a43j40($this) + other | 0);
  }
  function Char__minus_impl_a2frrh($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__toInt_impl_vasixd($this) {
    return _get_value__a43j40($this);
  }
  function toString($this) {
    // Inline function 'kotlin.js.unsafeCast' call
    return String.fromCharCode(_get_value__a43j40($this));
  }
  function Char__equals_impl_x6719k($this, other) {
    if (!(other instanceof Char))
      return false;
    return _get_value__a43j40($this) === _get_value__a43j40(other.v_1);
  }
  function Char__hashCode_impl_otmys($this) {
    return _get_value__a43j40($this);
  }
  function Companion() {
    Companion_instance = this;
    this.w_1 = _Char___init__impl__6a9atx(0);
    this.x_1 = _Char___init__impl__6a9atx(65535);
    this.y_1 = _Char___init__impl__6a9atx(55296);
    this.z_1 = _Char___init__impl__6a9atx(56319);
    this.a1_1 = _Char___init__impl__6a9atx(56320);
    this.b1_1 = _Char___init__impl__6a9atx(57343);
    this.c1_1 = _Char___init__impl__6a9atx(55296);
    this.d1_1 = _Char___init__impl__6a9atx(57343);
    this.e1_1 = 2;
    this.f1_1 = 16;
  }
  var Companion_instance;
  function Companion_getInstance() {
    if (Companion_instance == null)
      new Companion();
    return Companion_instance;
  }
  function Char(value) {
    Companion_getInstance();
    this.v_1 = value;
  }
  protoOf(Char).g1 = function (other) {
    return Char__compareTo_impl_ypi4mb(this.v_1, other);
  };
  protoOf(Char).d = function (other) {
    return Char__compareTo_impl_ypi4mb_0(this, other);
  };
  protoOf(Char).toString = function () {
    return toString(this.v_1);
  };
  protoOf(Char).equals = function (other) {
    return Char__equals_impl_x6719k(this.v_1, other);
  };
  protoOf(Char).hashCode = function () {
    return Char__hashCode_impl_otmys(this.v_1);
  };
  function Collection() {
  }
  function KtSet() {
  }
  function KtList() {
  }
  function Entry() {
  }
  function KtMap() {
  }
  function Companion_0() {
  }
  var Companion_instance_0;
  function Companion_getInstance_0() {
    return Companion_instance_0;
  }
  function Enum(name, ordinal) {
    this.r1_1 = name;
    this.s1_1 = ordinal;
  }
  protoOf(Enum).t1 = function (other) {
    return compareTo_0(this.s1_1, other.s1_1);
  };
  protoOf(Enum).d = function (other) {
    return this.t1(other instanceof Enum ? other : THROW_CCE());
  };
  protoOf(Enum).equals = function (other) {
    return this === other;
  };
  protoOf(Enum).hashCode = function () {
    return identityHashCode(this);
  };
  protoOf(Enum).toString = function () {
    return this.r1_1;
  };
  function toString_0(_this__u8e3s4) {
    var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
    return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
  }
  function Companion_1() {
    Companion_instance_1 = this;
    this.u1_1 = new Long(0, -2147483648);
    this.v1_1 = new Long(-1, 2147483647);
    this.w1_1 = 8;
    this.x1_1 = 64;
  }
  var Companion_instance_1;
  function Companion_getInstance_1() {
    if (Companion_instance_1 == null)
      new Companion_1();
    return Companion_instance_1;
  }
  function Long(low, high) {
    Companion_getInstance_1();
    Number_0.call(this);
    this.y1_1 = low;
    this.z1_1 = high;
  }
  protoOf(Long).a2 = function (other) {
    return compare(this, other);
  };
  protoOf(Long).d = function (other) {
    return this.a2(other instanceof Long ? other : THROW_CCE());
  };
  protoOf(Long).toString = function () {
    return toStringImpl(this, 10);
  };
  protoOf(Long).equals = function (other) {
    var tmp;
    if (other instanceof Long) {
      tmp = equalsLong(this, other);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Long).hashCode = function () {
    return hashCode(this);
  };
  protoOf(Long).valueOf = function () {
    return toNumber(this);
  };
  function abs(_this__u8e3s4) {
    var tmp;
    // Inline function 'kotlin.js.internal.isNegative' call
    if (_this__u8e3s4 < 0) {
      // Inline function 'kotlin.js.internal.unaryMinus' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = -_this__u8e3s4;
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  function FunctionAdapter() {
  }
  function arrayIterator(array) {
    return new arrayIterator$1(array);
  }
  function booleanArray(size) {
    var tmp0 = 'BooleanArray';
    // Inline function 'withType' call
    var array = fillArrayVal(Array(size), false);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function fillArrayVal(array, initValue) {
    var inductionVariable = 0;
    var last = array.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        array[i] = initValue;
      }
       while (!(i === last));
    return array;
  }
  function charArrayOf(arr) {
    var tmp0 = 'CharArray';
    // Inline function 'withType' call
    var array = new Uint16Array(arr);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function arrayIterator$1($array) {
    this.d2_1 = $array;
    this.c2_1 = 0;
  }
  protoOf(arrayIterator$1).h = function () {
    return !(this.c2_1 === this.d2_1.length);
  };
  protoOf(arrayIterator$1).i = function () {
    var tmp;
    if (!(this.c2_1 === this.d2_1.length)) {
      var _unary__edvuaz = this.c2_1;
      this.c2_1 = _unary__edvuaz + 1 | 0;
      tmp = this.d2_1[_unary__edvuaz];
    } else {
      throw NoSuchElementException_init_$Create$_0('' + this.c2_1);
    }
    return tmp;
  };
  function get_buf() {
    _init_properties_bitUtils_kt__nfcg4k();
    return buf;
  }
  var buf;
  function get_bufFloat64() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufFloat64;
  }
  var bufFloat64;
  var bufFloat32;
  function get_bufInt32() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufInt32;
  }
  var bufInt32;
  function get_lowIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return lowIndex;
  }
  var lowIndex;
  function get_highIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return highIndex;
  }
  var highIndex;
  function getNumberHashCode(obj) {
    _init_properties_bitUtils_kt__nfcg4k();
    // Inline function 'kotlin.js.jsBitwiseOr' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    if ((obj | 0) === obj) {
      return numberToInt(obj);
    }
    get_bufFloat64()[0] = obj;
    return imul(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
  }
  var properties_initialized_bitUtils_kt_i2bo3e;
  function _init_properties_bitUtils_kt__nfcg4k() {
    if (!properties_initialized_bitUtils_kt_i2bo3e) {
      properties_initialized_bitUtils_kt_i2bo3e = true;
      buf = new ArrayBuffer(8);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat64 = new Float64Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat32 = new Float32Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufInt32 = new Int32Array(get_buf());
      // Inline function 'kotlin.run' call
      get_bufFloat64()[0] = -1.0;
      lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
      highIndex = 1 - get_lowIndex() | 0;
    }
  }
  function get_ZERO() {
    _init_properties_boxedLong_kt__v24qrw();
    return ZERO;
  }
  var ZERO;
  function get_ONE() {
    _init_properties_boxedLong_kt__v24qrw();
    return ONE;
  }
  var ONE;
  function get_NEG_ONE() {
    _init_properties_boxedLong_kt__v24qrw();
    return NEG_ONE;
  }
  var NEG_ONE;
  function get_MAX_VALUE() {
    _init_properties_boxedLong_kt__v24qrw();
    return MAX_VALUE;
  }
  var MAX_VALUE;
  function get_MIN_VALUE() {
    _init_properties_boxedLong_kt__v24qrw();
    return MIN_VALUE;
  }
  var MIN_VALUE;
  function get_TWO_PWR_24_() {
    _init_properties_boxedLong_kt__v24qrw();
    return TWO_PWR_24_;
  }
  var TWO_PWR_24_;
  var longArrayClass;
  function compare(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (equalsLong(_this__u8e3s4, other)) {
      return 0;
    }
    var thisNeg = isNegative(_this__u8e3s4);
    var otherNeg = isNegative(other);
    return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
  }
  function convertToInt(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.y1_1;
  }
  function toNumber(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.z1_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
  }
  function toStringImpl(_this__u8e3s4, radix) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(_this__u8e3s4)) {
      return '0';
    }
    if (isNegative(_this__u8e3s4)) {
      if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
        var radixLong = fromInt(radix);
        var div = divide(_this__u8e3s4, radixLong);
        var rem = convertToInt(subtract(multiply(div, radixLong), _this__u8e3s4));
        var tmp = toStringImpl(div, radix);
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        return tmp + rem.toString(radix);
      } else {
        return '-' + toStringImpl(negate(_this__u8e3s4), radix);
      }
    }
    var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
    var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
    var rem_0 = _this__u8e3s4;
    var result = '';
    while (true) {
      var remDiv = divide(rem_0, radixToPower);
      var intval = convertToInt(subtract(rem_0, multiply(remDiv, radixToPower)));
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var digits = intval.toString(radix);
      rem_0 = remDiv;
      if (isZero(rem_0)) {
        return digits + result;
      } else {
        while (digits.length < digitsPerTime) {
          digits = '0' + digits;
        }
        result = digits + result;
      }
    }
  }
  function equalsLong(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.z1_1 === other.z1_1 && _this__u8e3s4.y1_1 === other.y1_1;
  }
  function hashCode(l) {
    _init_properties_boxedLong_kt__v24qrw();
    return l.y1_1 ^ l.z1_1;
  }
  function fromInt(value) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(value, value < 0 ? -1 : 0);
  }
  function isNegative(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.z1_1 < 0;
  }
  function subtract(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return add(_this__u8e3s4, negate(other));
  }
  function getLowBitsUnsigned(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.y1_1 >= 0 ? _this__u8e3s4.y1_1 : 4.294967296E9 + _this__u8e3s4.y1_1;
  }
  function isZero(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.z1_1 === 0 && _this__u8e3s4.y1_1 === 0;
  }
  function multiply(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    } else if (isZero(other)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = multiply(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(multiply(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(multiply(_this__u8e3s4, negate(other)));
    }
    if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) {
      return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
    }
    var a48 = _this__u8e3s4.z1_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.z1_1 & 65535;
    var a16 = _this__u8e3s4.y1_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.y1_1 & 65535;
    var b48 = other.z1_1 >>> 16 | 0;
    var b32 = other.z1_1 & 65535;
    var b16 = other.y1_1 >>> 16 | 0;
    var b00 = other.y1_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + imul(a00, b00) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + imul(a16, b00) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c16 = c16 + imul(a00, b16) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + imul(a32, b00) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a16, b16) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a00, b32) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (((imul(a48, b00) + imul(a32, b16) | 0) + imul(a16, b32) | 0) + imul(a00, b48) | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function negate(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return add(invert(_this__u8e3s4), new Long(1, 0));
  }
  function fromNumber(value) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isNaN_0(value)) {
      return get_ZERO();
    } else if (value <= -9.223372036854776E18) {
      return get_MIN_VALUE();
    } else if (value + 1 >= 9.223372036854776E18) {
      return get_MAX_VALUE();
    } else if (value < 0) {
      return negate(fromNumber(-value));
    } else {
      var twoPwr32 = 4.294967296E9;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp = value % twoPwr32 | 0;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp$ret$1 = value / twoPwr32 | 0;
      return new Long(tmp, tmp$ret$1);
    }
  }
  function add(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    var a48 = _this__u8e3s4.z1_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.z1_1 & 65535;
    var a16 = _this__u8e3s4.y1_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.y1_1 & 65535;
    var b48 = other.z1_1 >>> 16 | 0;
    var b32 = other.z1_1 & 65535;
    var b16 = other.y1_1 >>> 16 | 0;
    var b00 = other.y1_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + (a00 + b00 | 0) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + (a16 + b16 | 0) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + (a32 + b32 | 0) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (a48 + b48 | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function isOdd(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return (_this__u8e3s4.y1_1 & 1) === 1;
  }
  function lessThan(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) < 0;
  }
  function invert(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(~_this__u8e3s4.y1_1, ~_this__u8e3s4.z1_1);
  }
  function divide(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(other)) {
      throw Exception_init_$Create$_0('division by zero');
    } else if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) {
        return get_MIN_VALUE();
      } else if (equalsLong(other, get_MIN_VALUE())) {
        return get_ONE();
      } else {
        var halfThis = shiftRight(_this__u8e3s4, 1);
        var approx = shiftLeft(divide(halfThis, other), 1);
        if (equalsLong(approx, get_ZERO())) {
          return isNegative(other) ? get_ONE() : get_NEG_ONE();
        } else {
          var rem = subtract(_this__u8e3s4, multiply(other, approx));
          return add(approx, divide(rem, other));
        }
      }
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = divide(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(divide(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(divide(_this__u8e3s4, negate(other)));
    }
    var res = get_ZERO();
    var rem_0 = _this__u8e3s4;
    while (greaterThanOrEqual(rem_0, other)) {
      var approxDouble = toNumber(rem_0) / toNumber(other);
      var approx2 = Math.max(1.0, Math.floor(approxDouble));
      var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
      var delta = log2 <= 48 ? 1.0 : Math.pow(2.0, log2 - 48);
      var approxRes = fromNumber(approx2);
      var approxRem = multiply(approxRes, other);
      while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
        approx2 = approx2 - delta;
        approxRes = fromNumber(approx2);
        approxRem = multiply(approxRes, other);
      }
      if (isZero(approxRes)) {
        approxRes = get_ONE();
      }
      res = add(res, approxRes);
      rem_0 = subtract(rem_0, approxRem);
    }
    return res;
  }
  function shiftRight(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.y1_1 >>> numBits_0 | 0 | _this__u8e3s4.z1_1 << (32 - numBits_0 | 0), _this__u8e3s4.z1_1 >> numBits_0);
      } else {
        return new Long(_this__u8e3s4.z1_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.z1_1 >= 0 ? 0 : -1);
      }
    }
  }
  function shiftLeft(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.y1_1 << numBits_0, _this__u8e3s4.z1_1 << numBits_0 | (_this__u8e3s4.y1_1 >>> (32 - numBits_0 | 0) | 0));
      } else {
        return new Long(0, _this__u8e3s4.y1_1 << (numBits_0 - 32 | 0));
      }
    }
  }
  function greaterThan(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) > 0;
  }
  function greaterThanOrEqual(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) >= 0;
  }
  function modulo(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return subtract(_this__u8e3s4, multiply(divide(_this__u8e3s4, other), other));
  }
  function bitwiseXor(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(_this__u8e3s4.y1_1 ^ other.y1_1, _this__u8e3s4.z1_1 ^ other.z1_1);
  }
  function shiftRightUnsigned(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.y1_1 >>> numBits_0 | 0 | _this__u8e3s4.z1_1 << (32 - numBits_0 | 0), _this__u8e3s4.z1_1 >>> numBits_0 | 0);
      } else {
        var tmp;
        if (numBits_0 === 32) {
          tmp = new Long(_this__u8e3s4.z1_1, 0);
        } else {
          tmp = new Long(_this__u8e3s4.z1_1 >>> (numBits_0 - 32 | 0) | 0, 0);
        }
        return tmp;
      }
    }
  }
  function numberToLong(a) {
    _init_properties_boxedLong_kt__v24qrw();
    var tmp;
    if (a instanceof Long) {
      tmp = a;
    } else {
      tmp = fromNumber(a);
    }
    return tmp;
  }
  function isLongArray(a) {
    _init_properties_boxedLong_kt__v24qrw();
    return isJsArray(a) && a.$type$ === 'LongArray';
  }
  function longArrayClass$lambda(it) {
    _init_properties_boxedLong_kt__v24qrw();
    return !(it == null) ? isLongArray(it) : false;
  }
  var properties_initialized_boxedLong_kt_lfwt2;
  function _init_properties_boxedLong_kt__v24qrw() {
    if (!properties_initialized_boxedLong_kt_lfwt2) {
      properties_initialized_boxedLong_kt_lfwt2 = true;
      ZERO = fromInt(0);
      ONE = fromInt(1);
      NEG_ONE = fromInt(-1);
      MAX_VALUE = new Long(-1, 2147483647);
      MIN_VALUE = new Long(0, -2147483648);
      TWO_PWR_24_ = fromInt(16777216);
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp = Array;
      longArrayClass = new PrimitiveKClassImpl(tmp, 'LongArray', longArrayClass$lambda);
    }
  }
  function charSequenceGet(a, index) {
    var tmp;
    if (isString(a)) {
      tmp = charCodeAt(a, index);
    } else {
      tmp = a.b(index);
    }
    return tmp;
  }
  function isString(a) {
    return typeof a === 'string';
  }
  function charCodeAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.charCodeAt(index);
  }
  function charSequenceLength(a) {
    var tmp;
    if (isString(a)) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = a.length;
    } else {
      tmp = a.a();
    }
    return tmp;
  }
  function charSequenceSubSequence(a, startIndex, endIndex) {
    var tmp;
    if (isString(a)) {
      tmp = substring(a, startIndex, endIndex);
    } else {
      tmp = a.c(startIndex, endIndex);
    }
    return tmp;
  }
  function arrayToString(array) {
    return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
  }
  function contentHashCodeInternal(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    var a = _this__u8e3s4;
    if (a == null)
      return 0;
    var result = 1;
    var inductionVariable = 0;
    var last = a.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        result = imul(result, 31) + hashCode_0(a[i]) | 0;
      }
       while (inductionVariable < last);
    return result;
  }
  function contentEqualsInternal(_this__u8e3s4, other) {
    // Inline function 'kotlin.js.asDynamic' call
    var a = _this__u8e3s4;
    // Inline function 'kotlin.js.asDynamic' call
    var b = other;
    if (a === b)
      return true;
    if (a == null || b == null || !isArrayish(b) || a.length != b.length)
      return false;
    var inductionVariable = 0;
    var last = a.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals(a[i], b[i])) {
          return false;
        }
      }
       while (inductionVariable < last);
    return true;
  }
  function arrayToString$lambda(it) {
    return toString_1(it);
  }
  function compareTo_0(a, b) {
    var tmp;
    switch (typeof a) {
      case 'number':
        var tmp_0;
        if (typeof b === 'number') {
          tmp_0 = doubleCompareTo(a, b);
        } else {
          if (b instanceof Long) {
            tmp_0 = doubleCompareTo(a, toNumber(b));
          } else {
            tmp_0 = primitiveCompareTo(a, b);
          }
        }

        tmp = tmp_0;
        break;
      case 'string':
      case 'boolean':
      case 'bigint':
        tmp = primitiveCompareTo(a, b);
        break;
      default:
        tmp = compareToDoNotIntrinsicify(a, b);
        break;
    }
    return tmp;
  }
  function doubleCompareTo(a, b) {
    var tmp;
    if (a < b) {
      tmp = -1;
    } else if (a > b) {
      tmp = 1;
    } else if (a === b) {
      var tmp_0;
      if (a !== 0) {
        tmp_0 = 0;
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var ia = 1 / a;
        var tmp_1;
        // Inline function 'kotlin.js.asDynamic' call
        if (ia === 1 / b) {
          tmp_1 = 0;
        } else {
          if (ia < 0) {
            tmp_1 = -1;
          } else {
            tmp_1 = 1;
          }
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    } else if (a !== a) {
      tmp = b !== b ? 0 : 1;
    } else {
      tmp = -1;
    }
    return tmp;
  }
  function primitiveCompareTo(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function compareToDoNotIntrinsicify(a, b) {
    return a.d(b);
  }
  function identityHashCode(obj) {
    return getObjectHashCode(obj);
  }
  function objectCreate(proto) {
    proto = proto === VOID ? null : proto;
    return Object.create(proto);
  }
  function defineProp(obj, name, getter, setter, enumerable) {
    return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
  }
  function getObjectHashCode(obj) {
    // Inline function 'kotlin.js.jsIn' call
    if (!('kotlinHashCodeValue$' in obj)) {
      var hash = calculateRandomHash();
      var descriptor = new Object();
      descriptor.value = hash;
      descriptor.enumerable = false;
      Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
    }
    // Inline function 'kotlin.js.unsafeCast' call
    return obj['kotlinHashCodeValue$'];
  }
  function calculateRandomHash() {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    return Math.random() * 4.294967296E9 | 0;
  }
  function toString_1(o) {
    var tmp;
    if (o == null) {
      tmp = 'null';
    } else if (isArrayish(o)) {
      tmp = '[...]';
    } else if (!(typeof o.toString === 'function')) {
      tmp = anyToString(o);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = o.toString();
    }
    return tmp;
  }
  function anyToString(o) {
    return Object.prototype.toString.call(o);
  }
  function hashCode_0(obj) {
    if (obj == null)
      return 0;
    var typeOf = typeof obj;
    var tmp;
    switch (typeOf) {
      case 'object':
        tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
        break;
      case 'function':
        tmp = isCallableReference(obj) ? getCallableReferenceHashCode(obj) : getObjectHashCode(obj);
        break;
      case 'number':
        tmp = getNumberHashCode(obj);
        break;
      case 'boolean':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBooleanHashCode(obj);
        break;
      case 'string':
        tmp = getStringHashCode(String(obj));
        break;
      case 'bigint':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBigIntHashCode(obj);
        break;
      case 'symbol':
        tmp = getSymbolHashCode(obj);
        break;
      default:
        tmp = function () {
          throw new Error('Unexpected typeof `' + typeOf + '`');
        }();
        break;
    }
    return tmp;
  }
  function getCallableReferenceHashCode(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    var hash = obj.$flags;
    hash = imul(31, hash) + hashCode_0(obj.$id) | 0;
    var tmp = imul(31, hash);
    var tmp0_elvis_lhs = obj.$arity;
    // Inline function 'kotlin.js.unsafeCast' call
    hash = tmp + (tmp0_elvis_lhs == null ? -1 : tmp0_elvis_lhs) | 0;
    var bound = obj.$bound;
    if (bound != null && isJsArray(bound)) {
      // Inline function 'kotlin.js.unsafeCast' call
      var boundArray = bound;
      hash = imul(31, hash) + contentHashCodeInternal(boundArray) | 0;
    }
    return hash;
  }
  function getBooleanHashCode(value) {
    return value ? 1231 : 1237;
  }
  function getStringHashCode(str) {
    var hash = 0;
    var length = str.length;
    var inductionVariable = 0;
    var last = length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        var code = str.charCodeAt(i);
        hash = imul(hash, 31) + code | 0;
      }
       while (!(i === last));
    return hash;
  }
  function getBigIntHashCode(value) {
    var shiftNumber = BigInt(32);
    var mask = BigInt(4.294967295E9);
    var bigNumber = abs(value);
    var hashCode = 0;
    var tmp;
    // Inline function 'kotlin.js.internal.isNegative' call
    if (value < 0) {
      tmp = -1;
    } else {
      tmp = 1;
    }
    var signum = tmp;
    $l$loop: while (true) {
      // Inline function 'kotlin.js.internal.isZero' call
      if (!!(bigNumber == 0)) {
        break $l$loop;
      }
      // Inline function 'kotlin.js.internal.and' call
      // Inline function 'kotlin.js.jsBitwiseAnd' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.internal.toNumber' call
      var self_0 = bigNumber & mask;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var chunk = Number(self_0);
      hashCode = imul(31, hashCode) + chunk | 0;
      // Inline function 'kotlin.js.internal.shr' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bigNumber = bigNumber >> shiftNumber;
    }
    return imul(hashCode, signum);
  }
  function getSymbolHashCode(value) {
    var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
    var cachedHashCode = hashCodeMap.get(value);
    if (cachedHashCode !== VOID)
      return cachedHashCode;
    var hash = calculateRandomHash();
    hashCodeMap.set(value, hash);
    return hash;
  }
  function symbolIsSharable(symbol) {
    return Symbol.keyFor(symbol) != VOID;
  }
  function getSymbolMap() {
    if (symbolMap === VOID) {
      symbolMap = new Map();
    }
    return symbolMap;
  }
  function getSymbolWeakMap() {
    if (symbolWeakMap === VOID) {
      symbolWeakMap = new WeakMap();
    }
    return symbolWeakMap;
  }
  var symbolMap;
  var symbolWeakMap;
  function equals(obj1, obj2) {
    if (obj1 == null) {
      return obj2 == null;
    }
    if (obj2 == null) {
      return false;
    }
    if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
      return obj1.equals(obj2);
    }
    if (obj1 !== obj1) {
      return obj2 !== obj2;
    }
    if (typeof obj1 === 'number' && typeof obj2 === 'number') {
      var tmp;
      if (obj1 === obj2) {
        var tmp_0;
        if (obj1 !== 0) {
          tmp_0 = true;
        } else {
          // Inline function 'kotlin.js.asDynamic' call
          var tmp_1 = 1 / obj1;
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = tmp_1 === 1 / obj2;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      return tmp;
    }
    if (isCallableReference(obj1) && isCallableReference(obj2)) {
      if (obj1 === obj2)
        return true;
      if (obj1.$id != obj2.$id)
        return false;
      if (obj1.$flags != obj2.$flags)
        return false;
      if (obj1.$arity != obj2.$arity)
        return false;
      if (obj1.$bound == null && obj2.$bound == null)
        return true;
      if (obj1.$bound === obj2.$bound)
        return true;
      if (!isJsArray(obj1.$bound) || !isJsArray(obj2.$bound))
        return false;
      // Inline function 'kotlin.js.unsafeCast' call
      var bound1 = obj1.$bound;
      // Inline function 'kotlin.js.unsafeCast' call
      var bound2 = obj2.$bound;
      return contentEqualsInternal(bound1, bound2);
    }
    return obj1 === obj2;
  }
  function boxIntrinsic(x) {
    // Inline function 'kotlin.error' call
    var message = 'Should be lowered';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function unboxIntrinsic(x) {
    // Inline function 'kotlin.error' call
    var message = 'Should be lowered';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function captureStack(instance, constructorFunction) {
    if (Error.captureStackTrace != null) {
      Error.captureStackTrace(instance, constructorFunction);
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      instance.stack = (new Error()).stack;
    }
  }
  function protoOf(constructor) {
    return constructor.prototype;
  }
  function defineMessage(message, cause) {
    var tmp;
    if (isUndefined(message)) {
      var tmp_0;
      if (isUndefined(cause)) {
        tmp_0 = message;
      } else {
        var tmp1_elvis_lhs = cause == null ? null : cause.toString();
        tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
      }
      tmp = tmp_0;
    } else {
      tmp = message == null ? VOID : message;
    }
    return tmp;
  }
  function isUndefined(value) {
    return value === VOID;
  }
  function extendThrowable(this_, message, cause) {
    defineFieldOnInstance(this_, 'message', defineMessage(message, cause));
    defineFieldOnInstance(this_, 'cause', cause);
    defineFieldOnInstance(this_, 'name', Object.getPrototypeOf(this_).constructor.name);
  }
  function defineFieldOnInstance(this_, name, value) {
    Object.defineProperty(this_, name, {configurable: true, writable: true, value: value});
  }
  function noWhenBranchMatchedException() {
    throw NoWhenBranchMatchedException_init_$Create$();
  }
  function THROW_NPE() {
    throw NullPointerException_init_$Create$();
  }
  function THROW_CCE() {
    throw ClassCastException_init_$Create$();
  }
  function THROW_IAE(msg) {
    throw IllegalArgumentException_init_$Create$_0(msg);
  }
  function ensureNotNull(v) {
    var tmp;
    if (v == null) {
      THROW_NPE();
    } else {
      tmp = v;
    }
    return tmp;
  }
  function jsGenerateInterfaceSymbol() {
    return generateInterfaceSymbolById();
  }
  function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
    var undef = VOID;
    return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor};
  }
  function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'class';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    if (!(parent == null)) {
      ctor.prototype = Object.create(parent.prototype);
      ctor.prototype.constructor = ctor;
    }
    var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
    ctor.$metadata$ = metadata;
    var prototype = ctor.prototype;
    if (!(interfaces == null)) {
      var inductionVariable = 0;
      var last = interfaces.length;
      while (inductionVariable < last) {
        var i = interfaces[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        Object.assign(prototype, i.prototype);
        prototype[i.Symbol] = true;
      }
    }
    if (kind === 'interface') {
      ctor.Symbol = generateInterfaceSymbolById();
    }
  }
  function generateInterfaceSymbolById() {
    return '#__interface_' + generateInterfaceId();
  }
  function generateInterfaceId() {
    if (globalInterfaceId === VOID) {
      globalInterfaceId = 0;
    }
    // Inline function 'kotlin.js.unsafeCast' call
    globalInterfaceId = globalInterfaceId + 1 | 0;
    return globalInterfaceId;
  }
  var globalInterfaceId;
  function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'object';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'interface';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
    initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function primitiveArrayConcat(args) {
    var size_local = 0;
    var inductionVariable = 0;
    var last = args.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = size_local;
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        size_local = tmp + args[i].length | 0;
      }
       while (!(i === last));
    var a = args[0];
    // Inline function 'kotlin.js.unsafeCast' call
    var result = new a.constructor(size_local);
    // Inline function 'kotlin.js.asDynamic' call
    if (a.$type$ != null) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'withType' call
      result.$type$ = a.$type$;
    }
    size_local = 0;
    var inductionVariable_0 = 0;
    var last_0 = args.length - 1 | 0;
    if (inductionVariable_0 <= last_0)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var arr = args[i_0];
        var inductionVariable_1 = 0;
        var last_1 = arr.length - 1 | 0;
        if (inductionVariable_1 <= last_1)
          do {
            var j = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var _unary__edvuaz = size_local;
            size_local = _unary__edvuaz + 1 | 0;
            result[_unary__edvuaz] = arr[j];
          }
           while (!(j === last_1));
      }
       while (!(i_0 === last_0));
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return result;
  }
  function arrayConcat(args) {
    var len = args.length;
    // Inline function 'kotlin.js.unsafeCast' call
    var typed = Array(len);
    var inductionVariable = 0;
    var last = len - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var arr = args[i];
        if (!(!(arr == null) ? isArray(arr) : false)) {
          typed[i] = [].slice.call(arr);
        } else {
          typed[i] = arr;
        }
      }
       while (!(i === last));
    return [].concat.apply([], typed);
  }
  function toByte(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return a << 24 >> 24;
  }
  function numberToInt(a) {
    var tmp;
    if (a instanceof Long) {
      tmp = convertToInt(a);
    } else {
      tmp = doubleToInt(a);
    }
    return tmp;
  }
  function doubleToInt(a) {
    var tmp;
    if (a > 2147483647) {
      tmp = 2147483647;
    } else if (a < -2147483648) {
      tmp = -2147483648;
    } else {
      // Inline function 'kotlin.js.jsBitwiseOr' call
      tmp = a | 0;
    }
    return tmp;
  }
  function numberToDouble(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Number(a);
  }
  function toShort(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return a << 16 >> 16;
  }
  function numberToChar(a) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = numberToInt(a);
    var tmp$ret$0 = _UShort___init__impl__jigrne(toShort(this_0));
    return _Char___init__impl__6a9atx_0(tmp$ret$0);
  }
  function numberRangeToNumber(start, endInclusive) {
    return new IntRange(start, endInclusive);
  }
  function get_propertyRefClassMetadataCache() {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return propertyRefClassMetadataCache;
  }
  var propertyRefClassMetadataCache;
  function metadataObject() {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return createMetadata('class', VOID, VOID, VOID, VOID, VOID);
  }
  function getPropertyCallableRef(name, paramCount, superType, getter, setter, linkageError) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    getter.get = getter;
    getter.set = setter;
    getter.callableName = name;
    // Inline function 'kotlin.js.unsafeCast' call
    return getPropertyRefClass(getter, getKPropMetadata(paramCount, setter), superType);
  }
  function getPropertyRefClass(obj, metadata, superType) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    obj.$metadata$ = metadata;
    obj.constructor = obj;
    var symbol = superType.Symbol;
    if (symbol != null) {
      // Inline function 'kotlin.js.asDynamic' call
      obj[symbol] = true;
    }
    Object.assign(obj, superType.prototype);
    return obj;
  }
  function getKPropMetadata(paramCount, setter) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return get_propertyRefClassMetadataCache()[paramCount][setter == null ? 0 : 1];
  }
  function constructCallableReference(callable, arity, flags, signatureId, name, bounds) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    callable.callableName = name;
    callable.$flags = flags;
    callable.$arity = arity;
    callable.$id = signatureId;
    callable.$bound = bounds;
    return callable;
  }
  var properties_initialized_reflectRuntime_kt_inkhwd;
  function _init_properties_reflectRuntime_kt__5r4uu3() {
    if (!properties_initialized_reflectRuntime_kt_inkhwd) {
      properties_initialized_reflectRuntime_kt_inkhwd = true;
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = [metadataObject(), metadataObject()];
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_0 = [metadataObject(), metadataObject()];
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      propertyRefClassMetadataCache = [tmp, tmp_0, [metadataObject(), metadataObject()]];
    }
  }
  function isArrayish(o) {
    return isJsArray(o) || isView(o);
  }
  function isJsArray(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Array.isArray(obj);
  }
  function isCallableReference(value) {
    return typeof value === 'function' && value.$flags != null && value.$arity != null;
  }
  function isInterface(obj, iface) {
    return obj[iface.Symbol] === true;
  }
  function isArray(obj) {
    var tmp;
    if (isJsArray(obj)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = !obj.$type$;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function isNumber(a) {
    var tmp;
    if (typeof a === 'number') {
      tmp = true;
    } else {
      tmp = a instanceof Long;
    }
    return tmp;
  }
  function isComparable(value) {
    var type = typeof value;
    return type === 'string' || type === 'boolean' || isNumber(value) || isInterface(value, Comparable);
  }
  function isCharSequence(value) {
    return typeof value === 'string' || isInterface(value, CharSequence);
  }
  function get_VOID() {
    _init_properties_void_kt__3zg9as();
    return VOID;
  }
  var VOID;
  var properties_initialized_void_kt_e4ret2;
  function _init_properties_void_kt__3zg9as() {
    if (!properties_initialized_void_kt_e4ret2) {
      properties_initialized_void_kt_e4ret2 = true;
      VOID = void 0;
    }
  }
  function fill(_this__u8e3s4, element, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
    Companion_instance_4.f2(fromIndex, toIndex, _this__u8e3s4.length);
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(element, fromIndex, toIndex);
  }
  function copyOf(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var size = _this__u8e3s4.length;
    var tmp;
    if (newSize < 16 || size < 16) {
      tmp = fillFrom(_this__u8e3s4, new Int32Array(newSize));
    } else if (newSize > size) {
      // Inline function 'kotlin.also' call
      var this_0 = new Int32Array(newSize);
      // Inline function 'kotlin.js.asDynamic' call
      this_0.set(_this__u8e3s4);
      tmp = this_0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.slice(0, newSize);
    }
    return tmp;
  }
  function copyOf_0(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return arrayCopyResize(_this__u8e3s4, newSize, null);
  }
  function asList(_this__u8e3s4) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return new ArrayList(_this__u8e3s4);
  }
  function copyOf_1(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var size = _this__u8e3s4.length;
    var tmp;
    if (newSize < 16 || size < 16) {
      tmp = fillFrom(_this__u8e3s4, new Float32Array(newSize));
    } else if (newSize > size) {
      // Inline function 'kotlin.also' call
      var this_0 = new Float32Array(newSize);
      // Inline function 'kotlin.js.asDynamic' call
      this_0.set(_this__u8e3s4);
      tmp = this_0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.slice(0, newSize);
    }
    return tmp;
  }
  function fill_0(_this__u8e3s4, element, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
    Companion_instance_4.f2(fromIndex, toIndex, _this__u8e3s4.length);
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(element, fromIndex, toIndex);
  }
  function copyOf_2(_this__u8e3s4) {
    var tmp0 = 'BooleanArray';
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'withType' call
    var array = _this__u8e3s4.slice();
    array.$type$ = tmp0;
    return array;
  }
  function fill_1(_this__u8e3s4, element, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
    Companion_instance_4.f2(fromIndex, toIndex, _this__u8e3s4.length);
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(element, fromIndex, toIndex);
  }
  function contentHashCode(_this__u8e3s4) {
    return contentHashCodeInternal(_this__u8e3s4);
  }
  function sort(_this__u8e3s4) {
    if (_this__u8e3s4.length > 1) {
      sortArray(_this__u8e3s4);
    }
  }
  function sortWith(_this__u8e3s4, comparator) {
    if (_this__u8e3s4.length > 1) {
      sortArrayWith(_this__u8e3s4, comparator);
    }
  }
  function sort_0(_this__u8e3s4) {
    // Inline function 'kotlin.js.nativeSort' call
    var comparison = undefined;
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.sort(comparison);
  }
  function contentEquals(_this__u8e3s4, other) {
    return contentEqualsInternal(_this__u8e3s4, other);
  }
  function contentHashCode_0(_this__u8e3s4) {
    return contentHashCodeInternal(_this__u8e3s4);
  }
  function contentToString(_this__u8e3s4) {
    var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : joinToString(_this__u8e3s4, ', ', '[', ']');
    return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
  }
  function reverse(_this__u8e3s4) {
    var midPoint = (_this__u8e3s4.j() / 2 | 0) - 1 | 0;
    if (midPoint < 0)
      return Unit_instance;
    var reverseIndex = get_lastIndex_1(_this__u8e3s4);
    var inductionVariable = 0;
    if (inductionVariable <= midPoint)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = _this__u8e3s4.o(index);
        _this__u8e3s4.r(index, _this__u8e3s4.o(reverseIndex));
        _this__u8e3s4.r(reverseIndex, tmp);
        reverseIndex = reverseIndex - 1 | 0;
      }
       while (!(index === midPoint));
  }
  function digitToIntImpl(_this__u8e3s4) {
    // Inline function 'kotlin.code' call
    var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
    var index = binarySearchRange(Digit_getInstance().g2_1, ch);
    var diff = ch - Digit_getInstance().g2_1[index] | 0;
    return diff < 10 ? diff : -1;
  }
  function binarySearchRange(array, needle) {
    var bottom = 0;
    var top = array.length - 1 | 0;
    var middle = -1;
    var value = 0;
    while (bottom <= top) {
      middle = (bottom + top | 0) / 2 | 0;
      value = array[middle];
      if (needle > value)
        bottom = middle + 1 | 0;
      else if (needle === value)
        return middle;
      else
        top = middle - 1 | 0;
    }
    return middle - (needle < value ? 1 : 0) | 0;
  }
  function Digit() {
    Digit_instance = this;
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.g2_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296]);
  }
  var Digit_instance;
  function Digit_getInstance() {
    if (Digit_instance == null)
      new Digit();
    return Digit_instance;
  }
  function isDigitImpl(_this__u8e3s4) {
    return digitToIntImpl(_this__u8e3s4) >= 0;
  }
  function isWhitespaceImpl(_this__u8e3s4) {
    // Inline function 'kotlin.code' call
    var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
    return (9 <= ch ? ch <= 13 : false) || (28 <= ch ? ch <= 32 : false) || ch === 160 || (ch > 4096 && (ch === 5760 || (8192 <= ch ? ch <= 8202 : false) || ch === 8232 || ch === 8233 || ch === 8239 || ch === 8287 || ch === 12288));
  }
  function Comparator() {
  }
  function isNaN_0(_this__u8e3s4) {
    return !(_this__u8e3s4 === _this__u8e3s4);
  }
  function takeHighestOneBit(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 === 0) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.countLeadingZeroBits' call
      tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
    }
    return tmp;
  }
  function Unit() {
  }
  protoOf(Unit).toString = function () {
    return 'kotlin.Unit';
  };
  var Unit_instance;
  function Unit_getInstance() {
    return Unit_instance;
  }
  function uintCompare(v1, v2) {
    var tmp;
    if (v1 === v2) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.uintToDouble' call
      var tmp_0 = v1 >>> 0;
      // Inline function 'kotlin.uintToDouble' call
      if (tmp_0 < v2 >>> 0) {
        tmp = -1;
      } else {
        tmp = 1;
      }
    }
    return tmp;
  }
  function copyToArray(collection) {
    var tmp;
    // Inline function 'kotlin.js.asDynamic' call
    if (collection.toArray !== undefined) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = collection.toArray();
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = collectionToArray(collection);
    }
    return tmp;
  }
  function checkIndexOverflow(index) {
    if (index < 0) {
      throwIndexOverflow();
    }
    return index;
  }
  function arrayCopy(source, destination, destinationOffset, startIndex, endIndex) {
    Companion_instance_4.f2(startIndex, endIndex, source.length);
    var rangeSize = endIndex - startIndex | 0;
    Companion_instance_4.f2(destinationOffset, destinationOffset + rangeSize | 0, destination.length);
    if (isView(destination) && isView(source)) {
      // Inline function 'kotlin.js.asDynamic' call
      var subrange = source.subarray(startIndex, endIndex);
      // Inline function 'kotlin.js.asDynamic' call
      destination.set(subrange, destinationOffset);
    } else {
      if (!(source === destination) || destinationOffset <= startIndex) {
        var inductionVariable = 0;
        if (inductionVariable < rangeSize)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            destination[destinationOffset + index | 0] = source[startIndex + index | 0];
          }
           while (inductionVariable < rangeSize);
      } else {
        var inductionVariable_0 = rangeSize - 1 | 0;
        if (0 <= inductionVariable_0)
          do {
            var index_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + -1 | 0;
            destination[destinationOffset + index_0 | 0] = source[startIndex + index_0 | 0];
          }
           while (0 <= inductionVariable_0);
      }
    }
  }
  function collectionToArray(collection) {
    return collectionToArrayCommonImpl(collection);
  }
  function listOf(element) {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = [element];
    return new ArrayList(tmp$ret$0);
  }
  function sort_1(_this__u8e3s4) {
    collectionsSort(_this__u8e3s4, naturalOrder());
  }
  function sortWith_0(_this__u8e3s4, comparator) {
    collectionsSort(_this__u8e3s4, comparator);
  }
  function setOf(element) {
    return hashSetOf([element]);
  }
  function mapCapacity(expectedSize) {
    return expectedSize;
  }
  function collectionsSort(list, comparator) {
    if (list.j() <= 1)
      return Unit_instance;
    var array = copyToArray(list);
    sortArrayWith(array, comparator);
    var inductionVariable = 0;
    var last = array.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        list.r(i, array[i]);
      }
       while (inductionVariable < last);
  }
  function AbstractMutableCollection() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractMutableCollection).n = function (elements) {
    this.h2();
    var modified = false;
    var _iterator__ex2g4s = elements.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (this.f(element))
        modified = true;
    }
    return modified;
  };
  protoOf(AbstractMutableCollection).toJSON = function () {
    return this.toArray();
  };
  protoOf(AbstractMutableCollection).h2 = function () {
  };
  function IteratorImpl($outer) {
    this.k2_1 = $outer;
    this.i2_1 = 0;
    this.j2_1 = -1;
  }
  protoOf(IteratorImpl).h = function () {
    return this.i2_1 < this.k2_1.j();
  };
  protoOf(IteratorImpl).i = function () {
    if (!this.h())
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.i2_1;
    this.i2_1 = _unary__edvuaz + 1 | 0;
    tmp.j2_1 = _unary__edvuaz;
    return this.k2_1.o(this.j2_1);
  };
  function SubList(list, fromIndex, toIndex) {
    AbstractMutableList.call(this);
    this.m2_1 = list;
    this.n2_1 = fromIndex;
    this.o2_1 = 0;
    Companion_instance_4.f2(this.n2_1, toIndex, this.m2_1.j());
    this.o2_1 = toIndex - this.n2_1 | 0;
  }
  protoOf(SubList).p2 = function (index, element) {
    Companion_instance_4.q2(index, this.o2_1);
    this.m2_1.p2(this.n2_1 + index | 0, element);
    this.o2_1 = this.o2_1 + 1 | 0;
  };
  protoOf(SubList).o = function (index) {
    Companion_instance_4.s2(index, this.o2_1);
    return this.m2_1.o(this.n2_1 + index | 0);
  };
  protoOf(SubList).r = function (index, element) {
    Companion_instance_4.s2(index, this.o2_1);
    return this.m2_1.r(this.n2_1 + index | 0, element);
  };
  protoOf(SubList).j = function () {
    return this.o2_1;
  };
  protoOf(SubList).h2 = function () {
    return this.m2_1.h2();
  };
  function AbstractMutableList() {
    AbstractMutableCollection.call(this);
    this.r2_1 = 0;
  }
  protoOf(AbstractMutableList).f = function (element) {
    this.h2();
    this.p2(this.j(), element);
    return true;
  };
  protoOf(AbstractMutableList).g = function () {
    return new IteratorImpl(this);
  };
  protoOf(AbstractMutableList).h1 = function (element) {
    return this.j1(element) >= 0;
  };
  protoOf(AbstractMutableList).j1 = function (element) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var _iterator__ex2g4s = this.g();
      while (_iterator__ex2g4s.h()) {
        var item = _iterator__ex2g4s.i();
        if (equals(item, element)) {
          tmp$ret$0 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$0 = -1;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMutableList).t2 = function (fromIndex, toIndex) {
    return new SubList(this, fromIndex, toIndex);
  };
  protoOf(AbstractMutableList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_4.u2(this, other);
  };
  protoOf(AbstractMutableList).hashCode = function () {
    return Companion_instance_4.v2(this);
  };
  function AbstractMutableMap() {
    AbstractMap.call(this);
    this.y2_1 = null;
    this.z2_1 = null;
  }
  protoOf(AbstractMutableMap).a3 = function () {
    return new HashMapKeysDefault(this);
  };
  protoOf(AbstractMutableMap).b3 = function () {
    return new HashMapValuesDefault(this);
  };
  protoOf(AbstractMutableMap).c3 = function () {
    var tmp0_elvis_lhs = this.y2_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = this.a3();
      this.y2_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(AbstractMutableMap).p1 = function () {
    var tmp0_elvis_lhs = this.z2_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = this.b3();
      this.z2_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(AbstractMutableMap).h2 = function () {
  };
  function AbstractMutableSet() {
    AbstractMutableCollection.call(this);
  }
  protoOf(AbstractMutableSet).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtSet) : false))
      return false;
    return Companion_instance_6.h3(this, other);
  };
  protoOf(AbstractMutableSet).hashCode = function () {
    return Companion_instance_6.i3(this);
  };
  function arrayOfUninitializedElements(capacity) {
    // Inline function 'kotlin.require' call
    if (!(capacity >= 0)) {
      var message = 'capacity must be non-negative.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.arrayOfNulls' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return Array(capacity);
  }
  function resetRange(_this__u8e3s4, fromIndex, toIndex) {
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(null, fromIndex, toIndex);
  }
  function copyOfUninitializedElements(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return copyOf_0(_this__u8e3s4, newSize);
  }
  function resetAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4[index] = null;
  }
  function Companion_2() {
    Companion_instance_2 = this;
    var tmp = this;
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList_init_$Create$_0(0);
    this_0.m_1 = true;
    tmp.j3_1 = this_0;
  }
  var Companion_instance_2;
  function Companion_getInstance_2() {
    if (Companion_instance_2 == null)
      new Companion_2();
    return Companion_instance_2;
  }
  function ArrayList_init_$Init$($this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$() {
    return ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_0(initialCapacity, $this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    // Inline function 'kotlin.require' call
    if (!(initialCapacity >= 0)) {
      var message = 'Negative initial capacity: ' + initialCapacity;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function ArrayList_init_$Create$_0(initialCapacity) {
    return ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_1(elements, $this) {
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$0 = copyToArray(elements);
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$_1(elements) {
    return ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
  }
  function increaseLength($this, amount) {
    var previous = $this.j();
    // Inline function 'kotlin.js.asDynamic' call
    $this.l_1.length = $this.j() + amount | 0;
    return previous;
  }
  function rangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    Companion_instance_4.s2(index, $this.j());
    return index;
  }
  function insertionRangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    Companion_instance_4.q2(index, $this.j());
    return index;
  }
  function ArrayList(array) {
    Companion_getInstance_2();
    AbstractMutableList.call(this);
    this.l_1 = array;
    this.m_1 = false;
  }
  protoOf(ArrayList).j = function () {
    return this.l_1.length;
  };
  protoOf(ArrayList).o = function (index) {
    return this.l_1[rangeCheck(this, index)];
  };
  protoOf(ArrayList).r = function (index, element) {
    this.h2();
    rangeCheck(this, index);
    // Inline function 'kotlin.apply' call
    var this_0 = this.l_1[index];
    this.l_1[index] = element;
    return this_0;
  };
  protoOf(ArrayList).f = function (element) {
    this.h2();
    // Inline function 'kotlin.js.asDynamic' call
    this.l_1.push(element);
    this.r2_1 = this.r2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).p2 = function (index, element) {
    this.h2();
    // Inline function 'kotlin.js.asDynamic' call
    this.l_1.splice(insertionRangeCheck(this, index), 0, element);
    this.r2_1 = this.r2_1 + 1 | 0;
  };
  protoOf(ArrayList).n = function (elements) {
    this.h2();
    if (elements.p())
      return false;
    var offset = increaseLength(this, elements.j());
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = elements.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var index_0 = checkIndexOverflow(_unary__edvuaz);
      this.l_1[offset + index_0 | 0] = item;
    }
    this.r2_1 = this.r2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).k3 = function (index) {
    this.h2();
    rangeCheck(this, index);
    this.r2_1 = this.r2_1 + 1 | 0;
    var tmp;
    if (index === get_lastIndex_1(this)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = this.l_1.pop();
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = this.l_1.splice(index, 1)[0];
    }
    return tmp;
  };
  protoOf(ArrayList).j1 = function (element) {
    return indexOf(this.l_1, element);
  };
  protoOf(ArrayList).toString = function () {
    return arrayToString(this.l_1);
  };
  protoOf(ArrayList).l3 = function () {
    return [].slice.call(this.l_1);
  };
  protoOf(ArrayList).toArray = function () {
    return this.l3();
  };
  protoOf(ArrayList).h2 = function () {
    if (this.m_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  var _stableSortingIsSupported;
  function sortArray(array) {
    if (getStableSortingIsSupported()) {
      var comparison = sortArray$lambda;
      // Inline function 'kotlin.js.asDynamic' call
      array.sort(comparison);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      mergeSort(array, 0, get_lastIndex(array), naturalOrder());
    }
  }
  function sortArrayWith(array, comparator) {
    if (getStableSortingIsSupported()) {
      var comparison = sortArrayWith$lambda(comparator);
      // Inline function 'kotlin.js.asDynamic' call
      array.sort(comparison);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      mergeSort(array, 0, get_lastIndex(array), comparator);
    }
  }
  function getStableSortingIsSupported() {
    var tmp0_safe_receiver = _stableSortingIsSupported;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    _stableSortingIsSupported = false;
    // Inline function 'kotlin.js.unsafeCast' call
    var array = [];
    var inductionVariable = 0;
    if (inductionVariable < 600)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        array.push(index);
      }
       while (inductionVariable < 600);
    var comparison = getStableSortingIsSupported$lambda;
    // Inline function 'kotlin.js.asDynamic' call
    array.sort(comparison);
    var inductionVariable_0 = 1;
    var last = array.length;
    if (inductionVariable_0 < last)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var a = array[index_0 - 1 | 0];
        var b = array[index_0];
        if ((a & 3) === (b & 3) && a >= b)
          return false;
      }
       while (inductionVariable_0 < last);
    _stableSortingIsSupported = true;
    return true;
  }
  function mergeSort(array, start, endInclusive, comparator) {
    // Inline function 'kotlin.arrayOfNulls' call
    var size = array.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var buffer = Array(size);
    var result = mergeSort_0(array, buffer, start, endInclusive, comparator);
    if (!(result === array)) {
      var inductionVariable = start;
      if (inductionVariable <= endInclusive)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          array[i] = result[i];
        }
         while (!(i === endInclusive));
    }
  }
  function mergeSort_0(array, buffer, start, end, comparator) {
    if (start === end) {
      return array;
    }
    var median = (start + end | 0) / 2 | 0;
    var left = mergeSort_0(array, buffer, start, median, comparator);
    var right = mergeSort_0(array, buffer, median + 1 | 0, end, comparator);
    var target = left === buffer ? array : buffer;
    var leftIndex = start;
    var rightIndex = median + 1 | 0;
    var inductionVariable = start;
    if (inductionVariable <= end)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (leftIndex <= median && rightIndex <= end) {
          var leftValue = left[leftIndex];
          var rightValue = right[rightIndex];
          if (comparator.compare(leftValue, rightValue) <= 0) {
            target[i] = leftValue;
            leftIndex = leftIndex + 1 | 0;
          } else {
            target[i] = rightValue;
            rightIndex = rightIndex + 1 | 0;
          }
        } else if (leftIndex <= median) {
          target[i] = left[leftIndex];
          leftIndex = leftIndex + 1 | 0;
        } else {
          target[i] = right[rightIndex];
          rightIndex = rightIndex + 1 | 0;
        }
      }
       while (!(i === end));
    return target;
  }
  function sortArray$lambda(a, b) {
    return compareTo_0(a, b);
  }
  function sortArrayWith$lambda($comparator) {
    return function (a, b) {
      return $comparator.compare(a, b);
    };
  }
  function getStableSortingIsSupported$lambda(a, b) {
    return (a & 3) - (b & 3) | 0;
  }
  function HashMap_init_$Init$(internalMap, $this) {
    AbstractMutableMap.call($this);
    HashMap.call($this);
    $this.q3_1 = internalMap;
    return $this;
  }
  function HashMap_init_$Init$_0($this) {
    HashMap_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashMap_init_$Create$() {
    return HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
  }
  protoOf(HashMap).s3 = function () {
    this.q3_1.s3();
  };
  protoOf(HashMap).m1 = function (key) {
    return this.q3_1.t3(key);
  };
  protoOf(HashMap).n1 = function (value) {
    return this.q3_1.n1(value);
  };
  protoOf(HashMap).a3 = function () {
    return new HashMapKeys(this.q3_1);
  };
  protoOf(HashMap).b3 = function () {
    return new HashMapValues(this.q3_1);
  };
  protoOf(HashMap).q1 = function () {
    var tmp0_elvis_lhs = this.r3_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new HashMapEntrySet(this.q3_1);
      this.r3_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(HashMap).o1 = function (key) {
    return this.q3_1.o1(key);
  };
  protoOf(HashMap).d3 = function (key, value) {
    return this.q3_1.d3(key, value);
  };
  protoOf(HashMap).u3 = function (key) {
    return this.q3_1.u3(key);
  };
  protoOf(HashMap).j = function () {
    return this.q3_1.j();
  };
  function HashMap() {
    this.r3_1 = null;
  }
  function HashMapKeys(backing) {
    AbstractMutableSet.call(this);
    this.v3_1 = backing;
  }
  protoOf(HashMapKeys).j = function () {
    return this.v3_1.j();
  };
  protoOf(HashMapKeys).p = function () {
    return this.v3_1.j() === 0;
  };
  protoOf(HashMapKeys).h1 = function (element) {
    return this.v3_1.t3(element);
  };
  protoOf(HashMapKeys).f = function (element) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapKeys).n = function (elements) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapKeys).g = function () {
    return this.v3_1.w3();
  };
  protoOf(HashMapKeys).h2 = function () {
    return this.v3_1.x3();
  };
  function HashMapValues(backing) {
    AbstractMutableCollection.call(this);
    this.y3_1 = backing;
  }
  protoOf(HashMapValues).j = function () {
    return this.y3_1.j();
  };
  protoOf(HashMapValues).p = function () {
    return this.y3_1.j() === 0;
  };
  protoOf(HashMapValues).z3 = function (element) {
    return this.y3_1.n1(element);
  };
  protoOf(HashMapValues).h1 = function (element) {
    if (!true)
      return false;
    return this.z3(element);
  };
  protoOf(HashMapValues).a4 = function (element) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapValues).f = function (element) {
    return this.a4(element);
  };
  protoOf(HashMapValues).b4 = function (elements) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapValues).n = function (elements) {
    return this.b4(elements);
  };
  protoOf(HashMapValues).g = function () {
    return this.y3_1.c4();
  };
  protoOf(HashMapValues).h2 = function () {
    return this.y3_1.x3();
  };
  function HashMapEntrySet(backing) {
    HashMapEntrySetBase.call(this, backing);
  }
  protoOf(HashMapEntrySet).g = function () {
    return this.e4_1.f4();
  };
  function HashMapEntrySetBase(backing) {
    AbstractMutableSet.call(this);
    this.e4_1 = backing;
  }
  protoOf(HashMapEntrySetBase).j = function () {
    return this.e4_1.j();
  };
  protoOf(HashMapEntrySetBase).p = function () {
    return this.e4_1.j() === 0;
  };
  protoOf(HashMapEntrySetBase).g4 = function (element) {
    return this.e4_1.i4(element);
  };
  protoOf(HashMapEntrySetBase).h1 = function (element) {
    if (!(!(element == null) ? isInterface(element, Entry) : false))
      return false;
    return this.g4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).h4 = function (element) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).f = function (element) {
    return this.h4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).n = function (elements) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).i1 = function (elements) {
    return this.e4_1.j4(elements);
  };
  protoOf(HashMapEntrySetBase).h2 = function () {
    return this.e4_1.x3();
  };
  function HashMapKeysDefault$iterator$1($entryIterator) {
    this.k4_1 = $entryIterator;
  }
  protoOf(HashMapKeysDefault$iterator$1).h = function () {
    return this.k4_1.h();
  };
  protoOf(HashMapKeysDefault$iterator$1).i = function () {
    return this.k4_1.i().k1();
  };
  function HashMapKeysDefault(backingMap) {
    AbstractMutableSet.call(this);
    this.l4_1 = backingMap;
  }
  protoOf(HashMapKeysDefault).m4 = function (element) {
    throw UnsupportedOperationException_init_$Create$_0('Add is not supported on keys');
  };
  protoOf(HashMapKeysDefault).f = function (element) {
    return this.m4(element);
  };
  protoOf(HashMapKeysDefault).t3 = function (element) {
    return this.l4_1.m1(element);
  };
  protoOf(HashMapKeysDefault).h1 = function (element) {
    if (!true)
      return false;
    return this.t3(element);
  };
  protoOf(HashMapKeysDefault).g = function () {
    var entryIterator = this.l4_1.q1().g();
    return new HashMapKeysDefault$iterator$1(entryIterator);
  };
  protoOf(HashMapKeysDefault).j = function () {
    return this.l4_1.j();
  };
  protoOf(HashMapKeysDefault).h2 = function () {
    return this.l4_1.h2();
  };
  function HashMapValuesDefault$iterator$1($entryIterator) {
    this.n4_1 = $entryIterator;
  }
  protoOf(HashMapValuesDefault$iterator$1).h = function () {
    return this.n4_1.h();
  };
  protoOf(HashMapValuesDefault$iterator$1).i = function () {
    return this.n4_1.i().l1();
  };
  function HashMapValuesDefault(backingMap) {
    AbstractMutableCollection.call(this);
    this.o4_1 = backingMap;
  }
  protoOf(HashMapValuesDefault).a4 = function (element) {
    throw UnsupportedOperationException_init_$Create$_0('Add is not supported on values');
  };
  protoOf(HashMapValuesDefault).f = function (element) {
    return this.a4(element);
  };
  protoOf(HashMapValuesDefault).z3 = function (element) {
    return this.o4_1.n1(element);
  };
  protoOf(HashMapValuesDefault).h1 = function (element) {
    if (!true)
      return false;
    return this.z3(element);
  };
  protoOf(HashMapValuesDefault).g = function () {
    var entryIterator = this.o4_1.q1().g();
    return new HashMapValuesDefault$iterator$1(entryIterator);
  };
  protoOf(HashMapValuesDefault).j = function () {
    return this.o4_1.j();
  };
  protoOf(HashMapValuesDefault).h2 = function () {
    return this.o4_1.h2();
  };
  function HashSet_init_$Init$(map, $this) {
    AbstractMutableSet.call($this);
    HashSet.call($this);
    $this.p4_1 = map;
    return $this;
  }
  function HashSet_init_$Init$_0($this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashSet_init_$Create$() {
    return HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
  }
  function HashSet_init_$Init$_1(elements, $this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$_0(elements.j()), $this);
    var _iterator__ex2g4s = elements.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      $this.p4_1.d3(element, true);
    }
    return $this;
  }
  function HashSet_init_$Init$_2(initialCapacity, loadFactor, $this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$_1(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashSet_init_$Init$_3(initialCapacity, $this) {
    HashSet_init_$Init$_2(initialCapacity, 1.0, $this);
    return $this;
  }
  function HashSet_init_$Create$_0(initialCapacity) {
    return HashSet_init_$Init$_3(initialCapacity, objectCreate(protoOf(HashSet)));
  }
  protoOf(HashSet).f = function (element) {
    return this.p4_1.d3(element, true) == null;
  };
  protoOf(HashSet).h1 = function (element) {
    return this.p4_1.t3(element);
  };
  protoOf(HashSet).p = function () {
    return this.p4_1.j() === 0;
  };
  protoOf(HashSet).g = function () {
    return this.p4_1.w3();
  };
  protoOf(HashSet).j = function () {
    return this.p4_1.j();
  };
  function HashSet() {
  }
  function computeHashSize($this, capacity) {
    return takeHighestOneBit(imul(coerceAtLeast(capacity, 1), 3));
  }
  function computeShift($this, hashSize) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return clz32(hashSize) + 1 | 0;
  }
  function checkForComodification($this) {
    if (!($this.a5_1.x4_1 === $this.c5_1))
      throw ConcurrentModificationException_init_$Create$_0('The backing map has been modified after this entry was obtained.');
  }
  function InternalHashMap_init_$Init$($this) {
    InternalHashMap_init_$Init$_0(8, $this);
    return $this;
  }
  function InternalHashMap_init_$Create$() {
    return InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap_init_$Init$_0(initialCapacity, $this) {
    InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(computeHashSize(Companion_instance_3, initialCapacity)), 2, 0);
    return $this;
  }
  function InternalHashMap_init_$Create$_0(initialCapacity) {
    return InternalHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
    InternalHashMap_init_$Init$_0(initialCapacity, $this);
    // Inline function 'kotlin.require' call
    if (!(loadFactor > 0)) {
      var message = 'Non-positive load factor: ' + loadFactor;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function InternalHashMap_init_$Create$_1(initialCapacity, loadFactor) {
    return InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
  }
  function _get_capacity__a9k9f3($this) {
    return $this.q4_1.length;
  }
  function _get_hashSize__tftcho($this) {
    return $this.t4_1.length;
  }
  function registerModification($this) {
    $this.x4_1 = $this.x4_1 + 1 | 0;
  }
  function ensureExtraCapacity($this, n) {
    if (shouldCompact($this, n)) {
      compact($this, true);
    } else {
      ensureCapacity($this, $this.v4_1 + n | 0);
    }
  }
  function shouldCompact($this, extraCapacity) {
    var spareCapacity = _get_capacity__a9k9f3($this) - $this.v4_1 | 0;
    var gaps = $this.v4_1 - $this.j() | 0;
    return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
  }
  function ensureCapacity($this, minCapacity) {
    if (minCapacity < 0)
      throw RuntimeException_init_$Create$_0('too many elements');
    if (minCapacity > _get_capacity__a9k9f3($this)) {
      var newSize = Companion_instance_4.d5(_get_capacity__a9k9f3($this), minCapacity);
      $this.q4_1 = copyOfUninitializedElements($this.q4_1, newSize);
      var tmp = $this;
      var tmp0_safe_receiver = $this.r4_1;
      tmp.r4_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
      $this.s4_1 = copyOf($this.s4_1, newSize);
      var newHashSize = computeHashSize(Companion_instance_3, newSize);
      if (newHashSize > _get_hashSize__tftcho($this)) {
        rehash($this, newHashSize);
      }
    }
  }
  function allocateValuesArray($this) {
    var curValuesArray = $this.r4_1;
    if (!(curValuesArray == null))
      return curValuesArray;
    var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
    $this.r4_1 = newValuesArray;
    return newValuesArray;
  }
  function hash($this, key) {
    return key == null ? 0 : imul(hashCode_0(key), -1640531527) >>> $this.w4_1 | 0;
  }
  function compact($this, updateHashArray) {
    var i = 0;
    var j = 0;
    var valuesArray = $this.r4_1;
    while (i < $this.v4_1) {
      var hash = $this.s4_1[i];
      if (hash >= 0) {
        $this.q4_1[j] = $this.q4_1[i];
        if (!(valuesArray == null)) {
          valuesArray[j] = valuesArray[i];
        }
        if (updateHashArray) {
          $this.s4_1[j] = hash;
          $this.t4_1[hash] = j + 1 | 0;
        }
        j = j + 1 | 0;
      }
      i = i + 1 | 0;
    }
    resetRange($this.q4_1, j, $this.v4_1);
    if (valuesArray == null)
      null;
    else {
      resetRange(valuesArray, j, $this.v4_1);
    }
    $this.v4_1 = j;
  }
  function rehash($this, newHashSize) {
    registerModification($this);
    if ($this.v4_1 > $this.y4_1) {
      compact($this, false);
    }
    $this.t4_1 = new Int32Array(newHashSize);
    $this.w4_1 = computeShift(Companion_instance_3, newHashSize);
    var i = 0;
    while (i < $this.v4_1) {
      var _unary__edvuaz = i;
      i = _unary__edvuaz + 1 | 0;
      if (!putRehash($this, _unary__edvuaz)) {
        throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
      }
    }
  }
  function putRehash($this, i) {
    var hash_0 = hash($this, $this.q4_1[i]);
    var probesLeft = $this.u4_1;
    while (true) {
      var index = $this.t4_1[hash_0];
      if (index === 0) {
        $this.t4_1[hash_0] = i + 1 | 0;
        $this.s4_1[i] = hash_0;
        return true;
      }
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return false;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function findKey($this, key) {
    var hash_0 = hash($this, key);
    var probesLeft = $this.u4_1;
    while (true) {
      var index = $this.t4_1[hash_0];
      if (index === 0)
        return -1;
      if (equals($this.q4_1[index - 1 | 0], key))
        return index - 1 | 0;
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return -1;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function findValue($this, value) {
    var i = $this.v4_1;
    $l$loop: while (true) {
      i = i - 1 | 0;
      if (!(i >= 0)) {
        break $l$loop;
      }
      if ($this.s4_1[i] >= 0 && equals(ensureNotNull($this.r4_1)[i], value))
        return i;
    }
    return -1;
  }
  function addKey($this, key) {
    $this.x3();
    retry: while (true) {
      var hash_0 = hash($this, key);
      var tentativeMaxProbeDistance = coerceAtMost(imul($this.u4_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
      var probeDistance = 0;
      while (true) {
        var index = $this.t4_1[hash_0];
        if (index === 0) {
          if ($this.v4_1 >= _get_capacity__a9k9f3($this)) {
            ensureExtraCapacity($this, 1);
            continue retry;
          }
          var _unary__edvuaz = $this.v4_1;
          $this.v4_1 = _unary__edvuaz + 1 | 0;
          var putIndex = _unary__edvuaz;
          $this.q4_1[putIndex] = key;
          $this.s4_1[putIndex] = hash_0;
          $this.t4_1[hash_0] = putIndex + 1 | 0;
          $this.y4_1 = $this.y4_1 + 1 | 0;
          registerModification($this);
          if (probeDistance > $this.u4_1)
            $this.u4_1 = probeDistance;
          return putIndex;
        }
        if (equals($this.q4_1[index - 1 | 0], key)) {
          return -index | 0;
        }
        probeDistance = probeDistance + 1 | 0;
        if (probeDistance > tentativeMaxProbeDistance) {
          rehash($this, imul(_get_hashSize__tftcho($this), 2));
          continue retry;
        }
        var _unary__edvuaz_0 = hash_0;
        hash_0 = _unary__edvuaz_0 - 1 | 0;
        if (_unary__edvuaz_0 === 0)
          hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      }
    }
  }
  function removeEntryAt($this, index) {
    resetAt($this.q4_1, index);
    var tmp0_safe_receiver = $this.r4_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      resetAt(tmp0_safe_receiver, index);
    }
    removeHashAt($this, $this.s4_1[index]);
    $this.s4_1[index] = -1;
    $this.y4_1 = $this.y4_1 - 1 | 0;
    registerModification($this);
  }
  function removeHashAt($this, removedHash) {
    var hash_0 = removedHash;
    var hole = removedHash;
    var probeDistance = 0;
    while (true) {
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      var index = $this.t4_1[hash_0];
      probeDistance = probeDistance + 1 | 0;
      if (probeDistance > $this.u4_1) {
        $this.t4_1[hole] = 0;
        return Unit_instance;
      }
      if (index === 0) {
        $this.t4_1[hole] = 0;
        return Unit_instance;
      }
      var otherHash = hash($this, $this.q4_1[index - 1 | 0]);
      if (((otherHash - hash_0 | 0) & (_get_hashSize__tftcho($this) - 1 | 0)) >= probeDistance) {
        $this.t4_1[hole] = index;
        $this.s4_1[index - 1 | 0] = hole;
        hole = hash_0;
        probeDistance = 0;
      }
    }
  }
  function contentEquals_0($this, other) {
    return $this.y4_1 === other.j() && $this.j4(other.q1());
  }
  function Companion_3() {
    this.e5_1 = -1640531527;
    this.f5_1 = 8;
    this.g5_1 = 2;
    this.h5_1 = -1;
  }
  var Companion_instance_3;
  function Companion_getInstance_3() {
    return Companion_instance_3;
  }
  function Itr(map) {
    this.i5_1 = map;
    this.j5_1 = 0;
    this.k5_1 = -1;
    this.l5_1 = this.i5_1.x4_1;
    this.m5();
  }
  protoOf(Itr).m5 = function () {
    while (this.j5_1 < this.i5_1.v4_1 && this.i5_1.s4_1[this.j5_1] < 0) {
      this.j5_1 = this.j5_1 + 1 | 0;
    }
  };
  protoOf(Itr).h = function () {
    return this.j5_1 < this.i5_1.v4_1;
  };
  protoOf(Itr).n5 = function () {
    if (!(this.i5_1.x4_1 === this.l5_1))
      throw ConcurrentModificationException_init_$Create$();
  };
  function KeysItr(map) {
    Itr.call(this, map);
  }
  protoOf(KeysItr).i = function () {
    this.n5();
    if (this.j5_1 >= this.i5_1.v4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.j5_1;
    this.j5_1 = _unary__edvuaz + 1 | 0;
    tmp.k5_1 = _unary__edvuaz;
    var result = this.i5_1.q4_1[this.k5_1];
    this.m5();
    return result;
  };
  function ValuesItr(map) {
    Itr.call(this, map);
  }
  protoOf(ValuesItr).i = function () {
    this.n5();
    if (this.j5_1 >= this.i5_1.v4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.j5_1;
    this.j5_1 = _unary__edvuaz + 1 | 0;
    tmp.k5_1 = _unary__edvuaz;
    var result = ensureNotNull(this.i5_1.r4_1)[this.k5_1];
    this.m5();
    return result;
  };
  function EntriesItr(map) {
    Itr.call(this, map);
  }
  protoOf(EntriesItr).i = function () {
    this.n5();
    if (this.j5_1 >= this.i5_1.v4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.j5_1;
    this.j5_1 = _unary__edvuaz + 1 | 0;
    tmp.k5_1 = _unary__edvuaz;
    var result = new EntryRef(this.i5_1, this.k5_1);
    this.m5();
    return result;
  };
  protoOf(EntriesItr).a6 = function () {
    if (this.j5_1 >= this.i5_1.v4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.j5_1;
    this.j5_1 = _unary__edvuaz + 1 | 0;
    tmp.k5_1 = _unary__edvuaz;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.i5_1.q4_1[this.k5_1];
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = ensureNotNull(this.i5_1.r4_1)[this.k5_1];
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
    this.m5();
    return result;
  };
  protoOf(EntriesItr).b6 = function (sb) {
    if (this.j5_1 >= this.i5_1.v4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.j5_1;
    this.j5_1 = _unary__edvuaz + 1 | 0;
    tmp.k5_1 = _unary__edvuaz;
    var key = this.i5_1.q4_1[this.k5_1];
    if (equals(key, this.i5_1))
      sb.e6('(this Map)');
    else
      sb.d6(key);
    sb.f6(_Char___init__impl__6a9atx(61));
    var value = ensureNotNull(this.i5_1.r4_1)[this.k5_1];
    if (equals(value, this.i5_1))
      sb.e6('(this Map)');
    else
      sb.d6(value);
    this.m5();
  };
  function EntryRef(map, index) {
    this.a5_1 = map;
    this.b5_1 = index;
    this.c5_1 = this.a5_1.x4_1;
  }
  protoOf(EntryRef).k1 = function () {
    checkForComodification(this);
    return this.a5_1.q4_1[this.b5_1];
  };
  protoOf(EntryRef).l1 = function () {
    checkForComodification(this);
    return ensureNotNull(this.a5_1.r4_1)[this.b5_1];
  };
  protoOf(EntryRef).equals = function (other) {
    var tmp;
    var tmp_0;
    if (!(other == null) ? isInterface(other, Entry) : false) {
      tmp_0 = equals(other.k1(), this.k1());
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals(other.l1(), this.l1());
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EntryRef).hashCode = function () {
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.k1();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = this.l1();
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  };
  protoOf(EntryRef).toString = function () {
    return toString_0(this.k1()) + '=' + toString_0(this.l1());
  };
  function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
    this.q4_1 = keysArray;
    this.r4_1 = valuesArray;
    this.s4_1 = presenceArray;
    this.t4_1 = hashArray;
    this.u4_1 = maxProbeDistance;
    this.v4_1 = length;
    this.w4_1 = computeShift(Companion_instance_3, _get_hashSize__tftcho(this));
    this.x4_1 = 0;
    this.y4_1 = 0;
    this.z4_1 = false;
  }
  protoOf(InternalHashMap).j = function () {
    return this.y4_1;
  };
  protoOf(InternalHashMap).n1 = function (value) {
    return findValue(this, value) >= 0;
  };
  protoOf(InternalHashMap).o1 = function (key) {
    var index = findKey(this, key);
    if (index < 0)
      return null;
    return ensureNotNull(this.r4_1)[index];
  };
  protoOf(InternalHashMap).t3 = function (key) {
    return findKey(this, key) >= 0;
  };
  protoOf(InternalHashMap).d3 = function (key, value) {
    var index = addKey(this, key);
    var valuesArray = allocateValuesArray(this);
    if (index < 0) {
      var oldValue = valuesArray[(-index | 0) - 1 | 0];
      valuesArray[(-index | 0) - 1 | 0] = value;
      return oldValue;
    } else {
      valuesArray[index] = value;
      return null;
    }
  };
  protoOf(InternalHashMap).u3 = function (key) {
    this.x3();
    var index = findKey(this, key);
    if (index < 0)
      return null;
    var oldValue = ensureNotNull(this.r4_1)[index];
    removeEntryAt(this, index);
    return oldValue;
  };
  protoOf(InternalHashMap).s3 = function () {
    this.x3();
    var inductionVariable = 0;
    var last = this.v4_1 - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var hash = this.s4_1[i];
        if (hash >= 0) {
          this.t4_1[hash] = 0;
          this.s4_1[i] = -1;
        }
      }
       while (!(i === last));
    resetRange(this.q4_1, 0, this.v4_1);
    var tmp0_safe_receiver = this.r4_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      resetRange(tmp0_safe_receiver, 0, this.v4_1);
    }
    this.y4_1 = 0;
    this.v4_1 = 0;
    registerModification(this);
  };
  protoOf(InternalHashMap).equals = function (other) {
    var tmp;
    if (other === this) {
      tmp = true;
    } else {
      var tmp_0;
      if (!(other == null) ? isInterface(other, KtMap) : false) {
        tmp_0 = contentEquals_0(this, other);
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(InternalHashMap).hashCode = function () {
    var result = 0;
    var it = this.f4();
    while (it.h()) {
      result = result + it.a6() | 0;
    }
    return result;
  };
  protoOf(InternalHashMap).toString = function () {
    var sb = StringBuilder_init_$Create$(2 + imul(this.y4_1, 3) | 0);
    sb.e6('{');
    var i = 0;
    var it = this.f4();
    while (it.h()) {
      if (i > 0) {
        sb.e6(', ');
      }
      it.b6(sb);
      i = i + 1 | 0;
    }
    sb.e6('}');
    return sb.toString();
  };
  protoOf(InternalHashMap).x3 = function () {
    if (this.z4_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(InternalHashMap).i4 = function (entry) {
    var index = findKey(this, entry.k1());
    if (index < 0)
      return false;
    return equals(ensureNotNull(this.r4_1)[index], entry.l1());
  };
  protoOf(InternalHashMap).g6 = function (entry) {
    return this.i4(isInterface(entry, Entry) ? entry : THROW_CCE());
  };
  protoOf(InternalHashMap).w3 = function () {
    return new KeysItr(this);
  };
  protoOf(InternalHashMap).c4 = function () {
    return new ValuesItr(this);
  };
  protoOf(InternalHashMap).f4 = function () {
    return new EntriesItr(this);
  };
  function InternalMap() {
  }
  function LinkedHashMap_init_$Init$($this) {
    HashMap_init_$Init$_0($this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap_init_$Create$() {
    return LinkedHashMap_init_$Init$(objectCreate(protoOf(LinkedHashMap)));
  }
  protoOf(LinkedHashMap).h2 = function () {
    return this.q3_1.x3();
  };
  function LinkedHashMap() {
  }
  function LinkedHashSet_init_$Init$($this) {
    HashSet_init_$Init$_0($this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Create$() {
    return LinkedHashSet_init_$Init$(objectCreate(protoOf(LinkedHashSet)));
  }
  function LinkedHashSet_init_$Init$_0(elements, $this) {
    HashSet_init_$Init$_1(elements, $this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Create$_0(elements) {
    return LinkedHashSet_init_$Init$_0(elements, objectCreate(protoOf(LinkedHashSet)));
  }
  function LinkedHashSet_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashSet_init_$Init$_2(initialCapacity, loadFactor, $this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Init$_2(initialCapacity, $this) {
    LinkedHashSet_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  function LinkedHashSet_init_$Create$_1(initialCapacity) {
    return LinkedHashSet_init_$Init$_2(initialCapacity, objectCreate(protoOf(LinkedHashSet)));
  }
  protoOf(LinkedHashSet).h2 = function () {
    return this.p4_1.x3();
  };
  function LinkedHashSet() {
  }
  function UnsupportedOperationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException_init_$Create$() {
    var tmp = UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException_init_$Create$);
    return tmp;
  }
  function UnsupportedOperationException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException_init_$Create$_0(message) {
    var tmp = UnsupportedOperationException_init_$Init$_0(message, objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException_init_$Create$_0);
    return tmp;
  }
  function UnsupportedOperationException() {
    captureStack(this, UnsupportedOperationException);
  }
  function IllegalArgumentException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$() {
    var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$);
    return tmp;
  }
  function IllegalArgumentException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$_0(message) {
    var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$_0);
    return tmp;
  }
  function IllegalArgumentException() {
    captureStack(this, IllegalArgumentException);
  }
  function RuntimeException_init_$Init$($this) {
    Exception_init_$Init$($this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$() {
    var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$);
    return tmp;
  }
  function RuntimeException_init_$Init$_0(message, $this) {
    Exception_init_$Init$_0(message, $this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$_0(message) {
    var tmp = RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$_0);
    return tmp;
  }
  function RuntimeException() {
    captureStack(this, RuntimeException);
  }
  function Exception_init_$Init$($this) {
    extendThrowable($this);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$() {
    var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$);
    return tmp;
  }
  function Exception_init_$Init$_0(message, $this) {
    extendThrowable($this, message);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$_0(message) {
    var tmp = Exception_init_$Init$_0(message, objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$_0);
    return tmp;
  }
  function Exception() {
    captureStack(this, Exception);
  }
  function NoSuchElementException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$() {
    var tmp = NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$);
    return tmp;
  }
  function NoSuchElementException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$_0(message) {
    var tmp = NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$_0);
    return tmp;
  }
  function NoSuchElementException() {
    captureStack(this, NoSuchElementException);
  }
  function IndexOutOfBoundsException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$() {
    var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
    return tmp;
  }
  function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$_0(message) {
    var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
    return tmp;
  }
  function IndexOutOfBoundsException() {
    captureStack(this, IndexOutOfBoundsException);
  }
  function IllegalStateException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$() {
    var tmp = IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$);
    return tmp;
  }
  function IllegalStateException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$_0(message) {
    var tmp = IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$_0);
    return tmp;
  }
  function IllegalStateException() {
    captureStack(this, IllegalStateException);
  }
  function ConcurrentModificationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$() {
    var tmp = ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$);
    return tmp;
  }
  function ConcurrentModificationException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$_0(message) {
    var tmp = ConcurrentModificationException_init_$Init$_0(message, objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$_0);
    return tmp;
  }
  function ConcurrentModificationException() {
    captureStack(this, ConcurrentModificationException);
  }
  function ArithmeticException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException_init_$Create$() {
    var tmp = ArithmeticException_init_$Init$(objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException_init_$Create$);
    return tmp;
  }
  function ArithmeticException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException_init_$Create$_0(message) {
    var tmp = ArithmeticException_init_$Init$_0(message, objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException_init_$Create$_0);
    return tmp;
  }
  function ArithmeticException() {
    captureStack(this, ArithmeticException);
  }
  function UninitializedPropertyAccessException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    UninitializedPropertyAccessException.call($this);
    return $this;
  }
  function UninitializedPropertyAccessException_init_$Create$() {
    var tmp = UninitializedPropertyAccessException_init_$Init$(objectCreate(protoOf(UninitializedPropertyAccessException)));
    captureStack(tmp, UninitializedPropertyAccessException_init_$Create$);
    return tmp;
  }
  function UninitializedPropertyAccessException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    UninitializedPropertyAccessException.call($this);
    return $this;
  }
  function UninitializedPropertyAccessException_init_$Create$_0(message) {
    var tmp = UninitializedPropertyAccessException_init_$Init$_0(message, objectCreate(protoOf(UninitializedPropertyAccessException)));
    captureStack(tmp, UninitializedPropertyAccessException_init_$Create$_0);
    return tmp;
  }
  function UninitializedPropertyAccessException() {
    captureStack(this, UninitializedPropertyAccessException);
  }
  function NumberFormatException_init_$Init$($this) {
    IllegalArgumentException_init_$Init$($this);
    NumberFormatException.call($this);
    return $this;
  }
  function NumberFormatException_init_$Create$() {
    var tmp = NumberFormatException_init_$Init$(objectCreate(protoOf(NumberFormatException)));
    captureStack(tmp, NumberFormatException_init_$Create$);
    return tmp;
  }
  function NumberFormatException_init_$Init$_0(message, $this) {
    IllegalArgumentException_init_$Init$_0(message, $this);
    NumberFormatException.call($this);
    return $this;
  }
  function NumberFormatException_init_$Create$_0(message) {
    var tmp = NumberFormatException_init_$Init$_0(message, objectCreate(protoOf(NumberFormatException)));
    captureStack(tmp, NumberFormatException_init_$Create$_0);
    return tmp;
  }
  function NumberFormatException() {
    captureStack(this, NumberFormatException);
  }
  function AssertionError_init_$Init$($this) {
    Error_init_$Init$($this);
    AssertionError.call($this);
    return $this;
  }
  function AssertionError_init_$Create$() {
    var tmp = AssertionError_init_$Init$(objectCreate(protoOf(AssertionError)));
    captureStack(tmp, AssertionError_init_$Create$);
    return tmp;
  }
  function AssertionError_init_$Init$_0(message, $this) {
    var tmp = message == null ? null : toString_1(message);
    Error_init_$Init$_0(tmp, message instanceof Error ? message : null, $this);
    AssertionError.call($this);
    return $this;
  }
  function AssertionError_init_$Create$_0(message) {
    var tmp = AssertionError_init_$Init$_0(message, objectCreate(protoOf(AssertionError)));
    captureStack(tmp, AssertionError_init_$Create$_0);
    return tmp;
  }
  function AssertionError() {
    captureStack(this, AssertionError);
  }
  function Error_init_$Init$($this) {
    extendThrowable($this);
    Error_0.call($this);
    return $this;
  }
  function Error_init_$Create$() {
    var tmp = Error_init_$Init$(objectCreate(protoOf(Error_0)));
    captureStack(tmp, Error_init_$Create$);
    return tmp;
  }
  function Error_init_$Init$_0(message, cause, $this) {
    extendThrowable($this, message, cause);
    Error_0.call($this);
    return $this;
  }
  function Error_0() {
    captureStack(this, Error_0);
  }
  function NoWhenBranchMatchedException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoWhenBranchMatchedException.call($this);
    return $this;
  }
  function NoWhenBranchMatchedException_init_$Create$() {
    var tmp = NoWhenBranchMatchedException_init_$Init$(objectCreate(protoOf(NoWhenBranchMatchedException)));
    captureStack(tmp, NoWhenBranchMatchedException_init_$Create$);
    return tmp;
  }
  function NoWhenBranchMatchedException() {
    captureStack(this, NoWhenBranchMatchedException);
  }
  function NullPointerException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NullPointerException.call($this);
    return $this;
  }
  function NullPointerException_init_$Create$() {
    var tmp = NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
    captureStack(tmp, NullPointerException_init_$Create$);
    return tmp;
  }
  function NullPointerException() {
    captureStack(this, NullPointerException);
  }
  function ClassCastException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ClassCastException.call($this);
    return $this;
  }
  function ClassCastException_init_$Create$() {
    var tmp = ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
    captureStack(tmp, ClassCastException_init_$Create$);
    return tmp;
  }
  function ClassCastException() {
    captureStack(this, ClassCastException);
  }
  function fillFrom(src, dst) {
    var srcLen = src.length;
    var dstLen = dst.length;
    var index = 0;
    // Inline function 'kotlin.js.unsafeCast' call
    var arr = dst;
    while (index < srcLen && index < dstLen) {
      var tmp = index;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      arr[tmp] = src[_unary__edvuaz];
    }
    return dst;
  }
  function arrayCopyResize(source, newSize, defaultValue) {
    // Inline function 'kotlin.js.unsafeCast' call
    var result = source.slice(0, newSize);
    // Inline function 'kotlin.copyArrayType' call
    if (source.$type$ !== undefined) {
      result.$type$ = source.$type$;
    }
    var index = source.length;
    if (newSize > index) {
      // Inline function 'kotlin.js.asDynamic' call
      result.length = newSize;
      while (index < newSize) {
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        result[_unary__edvuaz] = defaultValue;
      }
    }
    return result;
  }
  function lazy(initializer) {
    return new UnsafeLazyImpl(initializer);
  }
  function abs_0(n) {
    return n < 0 ? -n | 0 : n;
  }
  function roundToInt(_this__u8e3s4) {
    var tmp;
    if (isNaN_0(_this__u8e3s4)) {
      throw IllegalArgumentException_init_$Create$_0('Cannot round NaN value.');
    } else if (_this__u8e3s4 > 2147483647) {
      tmp = 2147483647;
    } else if (_this__u8e3s4 < -2147483648) {
      tmp = -2147483648;
    } else {
      tmp = numberToInt(Math.round(_this__u8e3s4));
    }
    return tmp;
  }
  function roundToLong(_this__u8e3s4) {
    var tmp;
    if (isNaN_0(_this__u8e3s4)) {
      throw IllegalArgumentException_init_$Create$_0('Cannot round NaN value.');
    } else if (_this__u8e3s4 > toNumber(new Long(-1, 2147483647))) {
      tmp = new Long(-1, 2147483647);
    } else if (_this__u8e3s4 < toNumber(new Long(0, -2147483648))) {
      tmp = new Long(0, -2147483648);
    } else {
      tmp = numberToLong(Math.round(_this__u8e3s4));
    }
    return tmp;
  }
  var INV_2_26;
  var INV_2_53;
  function defaultPlatformRandom() {
    _init_properties_PlatformRandom_kt__6kjv62();
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$0 = Math.random() * Math.pow(2, 32) | 0;
    return Random_1(tmp$ret$0);
  }
  var properties_initialized_PlatformRandom_kt_uibhw8;
  function _init_properties_PlatformRandom_kt__6kjv62() {
    if (!properties_initialized_PlatformRandom_kt_uibhw8) {
      properties_initialized_PlatformRandom_kt_uibhw8 = true;
      // Inline function 'kotlin.math.pow' call
      INV_2_26 = Math.pow(2.0, -26);
      // Inline function 'kotlin.math.pow' call
      INV_2_53 = Math.pow(2.0, -53);
    }
  }
  function PrimitiveKClassImpl(jClass, simpleName, isInstanceFunction) {
    KClassImpl.call(this);
    this.q6_1 = jClass;
    this.r6_1 = simpleName;
    this.s6_1 = isInstanceFunction;
  }
  protoOf(PrimitiveKClassImpl).t6 = function () {
    return this.q6_1;
  };
  protoOf(PrimitiveKClassImpl).u6 = function () {
    return this.r6_1;
  };
  function KClassImpl() {
  }
  protoOf(KClassImpl).equals = function (other) {
    var tmp;
    if (other instanceof NothingKClassImpl) {
      tmp = false;
    } else {
      if (other instanceof KClassImpl) {
        tmp = (equals(this.t6(), other.t6()) && this.u6() == other.u6());
      } else {
        tmp = false;
      }
    }
    return tmp;
  };
  protoOf(KClassImpl).hashCode = function () {
    var tmp0_safe_receiver = this.u6();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : getStringHashCode(tmp0_safe_receiver);
    return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  };
  protoOf(KClassImpl).toString = function () {
    return 'class ' + this.u6();
  };
  function NothingKClassImpl() {
  }
  function KProperty0() {
  }
  function KProperty1() {
  }
  function StringBuilder_init_$Init$(capacity, $this) {
    StringBuilder_init_$Init$_0($this);
    return $this;
  }
  function StringBuilder_init_$Create$(capacity) {
    return StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder_init_$Init$_0($this) {
    StringBuilder.call($this, '');
    return $this;
  }
  function StringBuilder_init_$Create$_0() {
    return StringBuilder_init_$Init$_0(objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder(content) {
    this.c6_1 = content;
  }
  protoOf(StringBuilder).a = function () {
    // Inline function 'kotlin.js.asDynamic' call
    return this.c6_1.length;
  };
  protoOf(StringBuilder).b = function (index) {
    // Inline function 'kotlin.text.getOrElse' call
    var this_0 = this.c6_1;
    var tmp;
    if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
      tmp = charSequenceGet(this_0, index);
    } else {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
    }
    return tmp;
  };
  protoOf(StringBuilder).c = function (startIndex, endIndex) {
    return substring(this.c6_1, startIndex, endIndex);
  };
  protoOf(StringBuilder).f6 = function (value) {
    this.c6_1 = this.c6_1 + toString(value);
    return this;
  };
  protoOf(StringBuilder).e = function (value) {
    this.c6_1 = this.c6_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).d6 = function (value) {
    this.c6_1 = this.c6_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).v6 = function (value) {
    return this.e6(value.toString());
  };
  protoOf(StringBuilder).w6 = function (value) {
    return this.e6(value.toString());
  };
  protoOf(StringBuilder).e6 = function (value) {
    var tmp = this;
    var tmp_0 = this.c6_1;
    tmp.c6_1 = tmp_0 + (value == null ? 'null' : value);
    return this;
  };
  protoOf(StringBuilder).x6 = function (index, value) {
    Companion_instance_4.q2(index, this.a());
    this.c6_1 = substring(this.c6_1, 0, index) + toString(value) + substring_0(this.c6_1, index);
    return this;
  };
  protoOf(StringBuilder).toString = function () {
    return this.c6_1;
  };
  protoOf(StringBuilder).y6 = function (value, startIndex, endIndex) {
    var stringCsq = toString_1(value);
    Companion_instance_4.z6(startIndex, endIndex, stringCsq.length);
    this.c6_1 = this.c6_1 + substring(stringCsq, startIndex, endIndex);
    return this;
  };
  function uppercaseChar(_this__u8e3s4) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var uppercase = toString(_this__u8e3s4).toUpperCase();
    return uppercase.length > 1 ? _this__u8e3s4 : charCodeAt(uppercase, 0);
  }
  function isDigit(_this__u8e3s4) {
    if (_Char___init__impl__6a9atx(48) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(57) : false) {
      return true;
    }
    if (Char__compareTo_impl_ypi4mb(_this__u8e3s4, _Char___init__impl__6a9atx(128)) < 0) {
      return false;
    }
    return isDigitImpl(_this__u8e3s4);
  }
  function isWhitespace(_this__u8e3s4) {
    return isWhitespaceImpl(_this__u8e3s4);
  }
  function checkRadix(radix) {
    if (!(2 <= radix ? radix <= 36 : false)) {
      throw IllegalArgumentException_init_$Create$_0('radix ' + radix + ' was not in valid range 2..36');
    }
    return radix;
  }
  function toInt(_this__u8e3s4) {
    var tmp0_elvis_lhs = toIntOrNull(_this__u8e3s4);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      numberFormatError(_this__u8e3s4);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function digitOf(char, radix) {
    // Inline function 'kotlin.let' call
    var it = Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(48)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(57)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(48)) : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(90)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(97)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(122)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(97)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(128)) < 0 ? -1 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65313)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65338)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65313)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65345)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65370)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65345)) + 10 | 0 : digitToIntImpl(char);
    return it >= radix ? -1 : it;
  }
  function toDoubleOrNull(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.takeIf' call
    var this_0 = +_this__u8e3s4;
    var tmp;
    if (!(isNaN_0(this_0) && !isNaN_1(_this__u8e3s4) || (this_0 === 0.0 && isBlank(_this__u8e3s4)))) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    return tmp;
  }
  function isNaN_1(_this__u8e3s4) {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    switch (_this__u8e3s4.toLowerCase()) {
      case 'nan':
      case '+nan':
      case '-nan':
        return true;
      default:
        return false;
    }
  }
  var STRING_CASE_INSENSITIVE_ORDER;
  function substring(_this__u8e3s4, startIndex, endIndex) {
    _init_properties_stringJs_kt__bg7zye();
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex, endIndex);
  }
  function substring_0(_this__u8e3s4, startIndex) {
    _init_properties_stringJs_kt__bg7zye();
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex);
  }
  function compareTo_1(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    _init_properties_stringJs_kt__bg7zye();
    if (ignoreCase) {
      var n1 = _this__u8e3s4.length;
      var n2 = other.length;
      // Inline function 'kotlin.comparisons.minOf' call
      var min = Math.min(n1, n2);
      if (min === 0)
        return n1 - n2 | 0;
      var inductionVariable = 0;
      if (inductionVariable < min)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var thisChar = charCodeAt(_this__u8e3s4, index);
          var otherChar = charCodeAt(other, index);
          if (!(thisChar === otherChar)) {
            thisChar = uppercaseChar(thisChar);
            otherChar = uppercaseChar(otherChar);
            if (!(thisChar === otherChar)) {
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_0 = thisChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$2 = toString(this_0).toLowerCase();
              thisChar = charCodeAt(tmp$ret$2, 0);
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_1 = otherChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$6 = toString(this_1).toLowerCase();
              otherChar = charCodeAt(tmp$ret$6, 0);
              if (!(thisChar === otherChar)) {
                return Char__compareTo_impl_ypi4mb(thisChar, otherChar);
              }
            }
          }
        }
         while (inductionVariable < min);
      return n1 - n2 | 0;
    } else {
      return compareTo_0(_this__u8e3s4, other);
    }
  }
  function sam$kotlin_Comparator$0(function_0) {
    this.a7_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0).b7 = function (a, b) {
    return this.a7_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
    return this.b7(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).b2 = function () {
    return this.a7_1;
  };
  protoOf(sam$kotlin_Comparator$0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.b2(), other.b2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0).hashCode = function () {
    return hashCode_0(this.b2());
  };
  function STRING_CASE_INSENSITIVE_ORDER$lambda(a, b) {
    _init_properties_stringJs_kt__bg7zye();
    return compareTo_1(a, b, true);
  }
  var properties_initialized_stringJs_kt_nta8o4;
  function _init_properties_stringJs_kt__bg7zye() {
    if (!properties_initialized_stringJs_kt_nta8o4) {
      properties_initialized_stringJs_kt_nta8o4 = true;
      var tmp = STRING_CASE_INSENSITIVE_ORDER$lambda;
      STRING_CASE_INSENSITIVE_ORDER = new sam$kotlin_Comparator$0(tmp);
    }
  }
  function startsWith(_this__u8e3s4, prefix, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (!ignoreCase) {
      // Inline function 'kotlin.text.nativeStartsWith' call
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.startsWith(prefix, 0);
    } else
      return regionMatches(_this__u8e3s4, 0, prefix, 0, prefix.length, ignoreCase);
  }
  function regionMatches(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    return regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase);
  }
  var static_init_called;
  function static_init() {
    if (static_init_called)
      return Unit_instance;
    static_init_called = true;
    DurationUnit_NANOSECONDS_instance = new DurationUnit('NANOSECONDS', 0, 1.0);
    DurationUnit_MICROSECONDS_instance = new DurationUnit('MICROSECONDS', 1, 1000.0);
    DurationUnit_MILLISECONDS_instance = new DurationUnit('MILLISECONDS', 2, 1000000.0);
    DurationUnit_SECONDS_instance = new DurationUnit('SECONDS', 3, 1.0E9);
    DurationUnit_MINUTES_instance = new DurationUnit('MINUTES', 4, 6.0E10);
    DurationUnit_HOURS_instance = new DurationUnit('HOURS', 5, 3.6E12);
    DurationUnit_DAYS_instance = new DurationUnit('DAYS', 6, 8.64E13);
  }
  var DurationUnit_NANOSECONDS_instance;
  var DurationUnit_MICROSECONDS_instance;
  var DurationUnit_MILLISECONDS_instance;
  var DurationUnit_SECONDS_instance;
  var DurationUnit_MINUTES_instance;
  var DurationUnit_HOURS_instance;
  var DurationUnit_DAYS_instance;
  function DurationUnit(name, ordinal, scale) {
    Enum.call(this, name, ordinal);
    this.e7_1 = scale;
  }
  function convertDurationUnit(value, sourceUnit, targetUnit) {
    var sourceCompareTarget = compareTo_0(sourceUnit.e7_1, targetUnit.e7_1);
    return sourceCompareTarget > 0 ? value * (sourceUnit.e7_1 / targetUnit.e7_1) : sourceCompareTarget < 0 ? value / (targetUnit.e7_1 / sourceUnit.e7_1) : value;
  }
  function convertDurationUnit_0(value, sourceUnit, targetUnit) {
    var sourceCompareTarget = compareTo_0(sourceUnit.e7_1, targetUnit.e7_1);
    var tmp;
    if (sourceCompareTarget > 0) {
      var scale = numberToLong(sourceUnit.e7_1 / targetUnit.e7_1);
      var result = multiply(value, scale);
      tmp = equalsLong(divide(result, scale), value) ? result : compare(value, new Long(0, 0)) > 0 ? new Long(-1, 2147483647) : new Long(0, -2147483648);
    } else if (sourceCompareTarget < 0) {
      tmp = divide(value, numberToLong(targetUnit.e7_1 / sourceUnit.e7_1));
    } else {
      tmp = value;
    }
    return tmp;
  }
  function DurationUnit_NANOSECONDS_getInstance() {
    static_init();
    return DurationUnit_NANOSECONDS_instance;
  }
  function DurationUnit_MICROSECONDS_getInstance() {
    static_init();
    return DurationUnit_MICROSECONDS_instance;
  }
  function DurationUnit_MILLISECONDS_getInstance() {
    static_init();
    return DurationUnit_MILLISECONDS_instance;
  }
  function DurationUnit_SECONDS_getInstance() {
    static_init();
    return DurationUnit_SECONDS_instance;
  }
  function DurationUnit_MINUTES_getInstance() {
    static_init();
    return DurationUnit_MINUTES_instance;
  }
  function DurationUnit_HOURS_getInstance() {
    static_init();
    return DurationUnit_HOURS_instance;
  }
  function DurationUnit_DAYS_getInstance() {
    static_init();
    return DurationUnit_DAYS_instance;
  }
  function MonotonicTimeSource() {
    MonotonicTimeSource_instance = this;
    var tmp = this;
    // Inline function 'kotlin.run' call
    var isNode = typeof process !== 'undefined' && process.versions && !!process.versions.node;
    var tmp_0;
    if (isNode) {
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$2 = process;
      tmp_0 = new HrTimeSource(tmp$ret$2);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp0_safe_receiver = typeof self !== 'undefined' ? self : globalThis;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.performance;
      var tmp_1;
      if (tmp1_safe_receiver == null) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_1 = new PerformanceTimeSource(tmp1_safe_receiver);
      }
      var tmp2_elvis_lhs = tmp_1;
      tmp_0 = tmp2_elvis_lhs == null ? DateNowTimeSource_instance : tmp2_elvis_lhs;
    }
    tmp.f7_1 = tmp_0;
  }
  protoOf(MonotonicTimeSource).g7 = function () {
    return this.f7_1.g7();
  };
  protoOf(MonotonicTimeSource).h7 = function () {
    return new ValueTimeMark(this.g7());
  };
  protoOf(MonotonicTimeSource).i7 = function (timeMark) {
    return this.f7_1.i7(timeMark);
  };
  protoOf(MonotonicTimeSource).j7 = function (one, another) {
    return this.f7_1.j7(one, another);
  };
  var MonotonicTimeSource_instance;
  function MonotonicTimeSource_getInstance() {
    if (MonotonicTimeSource_instance == null)
      new MonotonicTimeSource();
    return MonotonicTimeSource_instance;
  }
  function Reading(components) {
    this.k7_1 = components;
  }
  protoOf(Reading).equals = function (other) {
    var tmp;
    if (other instanceof Reading) {
      tmp = contentEquals(this.k7_1, other.k7_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Reading).hashCode = function () {
    return contentHashCode_0(this.k7_1);
  };
  protoOf(Reading).toString = function () {
    return contentToString(this.k7_1);
  };
  function HrTimeSource(process) {
    this.l7_1 = process;
  }
  protoOf(HrTimeSource).g7 = function () {
    return _ValueTimeMark___init__impl__uyfl2m(new Reading(this.l7_1.hrtime()));
  };
  protoOf(HrTimeSource).h7 = function () {
    return new ValueTimeMark(this.g7());
  };
  protoOf(HrTimeSource).i7 = function (timeMark) {
    var tmp = _ValueTimeMark___get_reading__impl__5qz8rd(timeMark);
    // Inline function 'kotlin.let' call
    var destruct = this.l7_1.hrtime((tmp instanceof Reading ? tmp : THROW_CCE()).k7_1);
    // Inline function 'kotlin.collections.component1' call
    var seconds = destruct[0];
    // Inline function 'kotlin.collections.component2' call
    var nanos = destruct[1];
    return Duration__plus_impl_yu9v8f(toDuration(seconds, DurationUnit_SECONDS_getInstance()), toDuration(nanos, DurationUnit_NANOSECONDS_getInstance()));
  };
  protoOf(HrTimeSource).j7 = function (one, another) {
    var tmp = _ValueTimeMark___get_reading__impl__5qz8rd(one);
    var _destruct__k2r9zo = tmp instanceof Reading ? tmp : THROW_CCE();
    // Inline function 'kotlin.time.Reading.component1' call
    // Inline function 'kotlin.collections.component1' call
    var s1 = _destruct__k2r9zo.k7_1[0];
    // Inline function 'kotlin.time.Reading.component2' call
    // Inline function 'kotlin.collections.component2' call
    var n1 = _destruct__k2r9zo.k7_1[1];
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(another);
    var _destruct__k2r9zo_0 = tmp_0 instanceof Reading ? tmp_0 : THROW_CCE();
    // Inline function 'kotlin.time.Reading.component1' call
    // Inline function 'kotlin.collections.component1' call
    var s2 = _destruct__k2r9zo_0.k7_1[0];
    // Inline function 'kotlin.time.Reading.component2' call
    // Inline function 'kotlin.collections.component2' call
    var n2 = _destruct__k2r9zo_0.k7_1[1];
    return Duration__plus_impl_yu9v8f(s1 === s2 && n1 === n2 ? Companion_getInstance_10().n7_1 : toDuration(s1 - s2, DurationUnit_SECONDS_getInstance()), toDuration(n1 - n2, DurationUnit_NANOSECONDS_getInstance()));
  };
  protoOf(HrTimeSource).toString = function () {
    return 'TimeSource(process.hrtime())';
  };
  function read($this) {
    return $this.s7_1.now();
  }
  function PerformanceTimeSource(performance) {
    this.s7_1 = performance;
  }
  protoOf(PerformanceTimeSource).g7 = function () {
    return _ValueTimeMark___init__impl__uyfl2m(read(this));
  };
  protoOf(PerformanceTimeSource).h7 = function () {
    return new ValueTimeMark(this.g7());
  };
  protoOf(PerformanceTimeSource).i7 = function (timeMark) {
    Companion_getInstance_10();
    var tmp = read(this);
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(timeMark);
    // Inline function 'kotlin.time.Companion.milliseconds' call
    var this_0 = tmp - (typeof tmp_0 === 'number' ? tmp_0 : THROW_CCE());
    return toDuration(this_0, DurationUnit_MILLISECONDS_getInstance());
  };
  protoOf(PerformanceTimeSource).j7 = function (one, another) {
    var tmp = _ValueTimeMark___get_reading__impl__5qz8rd(one);
    var ms1 = typeof tmp === 'number' ? tmp : THROW_CCE();
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(another);
    var ms2 = typeof tmp_0 === 'number' ? tmp_0 : THROW_CCE();
    var tmp_1;
    if (ms1 === ms2) {
      tmp_1 = Companion_getInstance_10().n7_1;
    } else {
      Companion_getInstance_10();
      // Inline function 'kotlin.time.Companion.milliseconds' call
      var this_0 = ms1 - ms2;
      tmp_1 = toDuration(this_0, DurationUnit_MILLISECONDS_getInstance());
    }
    return tmp_1;
  };
  protoOf(PerformanceTimeSource).toString = function () {
    return 'TimeSource(self.performance.now())';
  };
  function read_0($this) {
    return Date.now();
  }
  function DateNowTimeSource() {
  }
  protoOf(DateNowTimeSource).g7 = function () {
    return _ValueTimeMark___init__impl__uyfl2m(read_0(this));
  };
  protoOf(DateNowTimeSource).h7 = function () {
    return new ValueTimeMark(this.g7());
  };
  protoOf(DateNowTimeSource).i7 = function (timeMark) {
    Companion_getInstance_10();
    var tmp = read_0(this);
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(timeMark);
    // Inline function 'kotlin.time.Companion.milliseconds' call
    var this_0 = tmp - (typeof tmp_0 === 'number' ? tmp_0 : THROW_CCE());
    return toDuration(this_0, DurationUnit_MILLISECONDS_getInstance());
  };
  protoOf(DateNowTimeSource).j7 = function (one, another) {
    var tmp = _ValueTimeMark___get_reading__impl__5qz8rd(one);
    var ms1 = typeof tmp === 'number' ? tmp : THROW_CCE();
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(another);
    var ms2 = typeof tmp_0 === 'number' ? tmp_0 : THROW_CCE();
    var tmp_1;
    if (ms1 === ms2) {
      tmp_1 = Companion_getInstance_10().n7_1;
    } else {
      Companion_getInstance_10();
      // Inline function 'kotlin.time.Companion.milliseconds' call
      var this_0 = ms1 - ms2;
      tmp_1 = toDuration(this_0, DurationUnit_MILLISECONDS_getInstance());
    }
    return tmp_1;
  };
  protoOf(DateNowTimeSource).toString = function () {
    return 'TimeSource(Date.now())';
  };
  var DateNowTimeSource_instance;
  function DateNowTimeSource_getInstance() {
    return DateNowTimeSource_instance;
  }
  function AbstractCollection$toString$lambda(this$0) {
    return function (it) {
      return it === this$0 ? '(this Collection)' : toString_0(it);
    };
  }
  function AbstractCollection() {
  }
  protoOf(AbstractCollection).h1 = function (element) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(this, Collection)) {
        tmp = this.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = this.g();
      while (_iterator__ex2g4s.h()) {
        var element_0 = _iterator__ex2g4s.i();
        if (equals(element_0, element)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).i1 = function (elements) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(elements, Collection)) {
        tmp = elements.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = elements.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (!this.h1(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).p = function () {
    return this.j() === 0;
  };
  protoOf(AbstractCollection).toString = function () {
    return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
  };
  protoOf(AbstractCollection).toArray = function () {
    return collectionToArray(this);
  };
  function IteratorImpl_0($outer) {
    this.u7_1 = $outer;
    this.t7_1 = 0;
  }
  protoOf(IteratorImpl_0).h = function () {
    return this.t7_1 < this.u7_1.j();
  };
  protoOf(IteratorImpl_0).i = function () {
    if (!this.h())
      throw NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.t7_1;
    this.t7_1 = _unary__edvuaz + 1 | 0;
    return this.u7_1.o(_unary__edvuaz);
  };
  function Companion_4() {
    this.e2_1 = 2147483639;
  }
  protoOf(Companion_4).s2 = function (index, size) {
    if (index < 0 || index >= size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_4).q2 = function (index, size) {
    if (index < 0 || index > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_4).f2 = function (fromIndex, toIndex, size) {
    if (fromIndex < 0 || toIndex > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
    }
    if (fromIndex > toIndex) {
      throw IllegalArgumentException_init_$Create$_0('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
    }
  };
  protoOf(Companion_4).z6 = function (startIndex, endIndex, size) {
    if (startIndex < 0 || endIndex > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('startIndex: ' + startIndex + ', endIndex: ' + endIndex + ', size: ' + size);
    }
    if (startIndex > endIndex) {
      throw IllegalArgumentException_init_$Create$_0('startIndex: ' + startIndex + ' > endIndex: ' + endIndex);
    }
  };
  protoOf(Companion_4).d5 = function (oldCapacity, minCapacity) {
    var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
    if ((newCapacity - minCapacity | 0) < 0)
      newCapacity = minCapacity;
    if ((newCapacity - 2147483639 | 0) > 0)
      newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
    return newCapacity;
  };
  protoOf(Companion_4).v2 = function (c) {
    var hashCode = 1;
    var _iterator__ex2g4s = c.g();
    while (_iterator__ex2g4s.h()) {
      var e = _iterator__ex2g4s.i();
      var tmp = imul(31, hashCode);
      var tmp1_elvis_lhs = e == null ? null : hashCode_0(e);
      hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(Companion_4).u2 = function (c, other) {
    if (!(c.j() === other.j()))
      return false;
    var otherIterator = other.g();
    var _iterator__ex2g4s = c.g();
    while (_iterator__ex2g4s.h()) {
      var elem = _iterator__ex2g4s.i();
      var elemOther = otherIterator.i();
      if (!equals(elem, elemOther)) {
        return false;
      }
    }
    return true;
  };
  var Companion_instance_4;
  function Companion_getInstance_4() {
    return Companion_instance_4;
  }
  function AbstractList() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractList).g = function () {
    return new IteratorImpl_0(this);
  };
  protoOf(AbstractList).j1 = function (element) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var _iterator__ex2g4s = this.g();
      while (_iterator__ex2g4s.h()) {
        var item = _iterator__ex2g4s.i();
        if (equals(item, element)) {
          tmp$ret$0 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$0 = -1;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_4.u2(this, other);
  };
  protoOf(AbstractList).hashCode = function () {
    return Companion_instance_4.v2(this);
  };
  function AbstractMap$values$1$iterator$1($entryIterator) {
    this.v7_1 = $entryIterator;
  }
  protoOf(AbstractMap$values$1$iterator$1).h = function () {
    return this.v7_1.h();
  };
  protoOf(AbstractMap$values$1$iterator$1).i = function () {
    return this.v7_1.i().l1();
  };
  function toString_2($this, entry) {
    return toString_3($this, entry.k1()) + '=' + toString_3($this, entry.l1());
  }
  function toString_3($this, o) {
    return o === $this ? '(this Map)' : toString_0(o);
  }
  function implFindEntry($this, key) {
    var tmp0 = $this.q1();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (equals(element.k1(), key)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    return tmp$ret$0;
  }
  function Companion_5() {
  }
  var Companion_instance_5;
  function Companion_getInstance_5() {
    return Companion_instance_5;
  }
  function AbstractMap$toString$lambda(this$0) {
    return function (it) {
      return toString_2(this$0, it);
    };
  }
  function AbstractMap$values$1(this$0) {
    this.w7_1 = this$0;
    AbstractCollection.call(this);
  }
  protoOf(AbstractMap$values$1).z3 = function (element) {
    return this.w7_1.n1(element);
  };
  protoOf(AbstractMap$values$1).h1 = function (element) {
    if (!true)
      return false;
    return this.z3(element);
  };
  protoOf(AbstractMap$values$1).g = function () {
    var entryIterator = this.w7_1.q1().g();
    return new AbstractMap$values$1$iterator$1(entryIterator);
  };
  protoOf(AbstractMap$values$1).j = function () {
    return this.w7_1.j();
  };
  function AbstractMap() {
    this.e3_1 = null;
    this.f3_1 = null;
  }
  protoOf(AbstractMap).m1 = function (key) {
    return !(implFindEntry(this, key) == null);
  };
  protoOf(AbstractMap).n1 = function (value) {
    var tmp0 = this.q1();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (equals(element.l1(), value)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).g3 = function (entry) {
    if (!(!(entry == null) ? isInterface(entry, Entry) : false))
      return false;
    var key = entry.k1();
    var value = entry.l1();
    // Inline function 'kotlin.collections.get' call
    var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).o1(key);
    if (!equals(value, ourValue)) {
      return false;
    }
    var tmp;
    if (ourValue == null) {
      // Inline function 'kotlin.collections.containsKey' call
      tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).m1(key);
    } else {
      tmp = false;
    }
    if (tmp) {
      return false;
    }
    return true;
  };
  protoOf(AbstractMap).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtMap) : false))
      return false;
    if (!(this.j() === other.j()))
      return false;
    var tmp0 = other.q1();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (!this.g3(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).o1 = function (key) {
    var tmp0_safe_receiver = implFindEntry(this, key);
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.l1();
  };
  protoOf(AbstractMap).hashCode = function () {
    return hashCode_0(this.q1());
  };
  protoOf(AbstractMap).j = function () {
    return this.q1().j();
  };
  protoOf(AbstractMap).toString = function () {
    var tmp = this.q1();
    return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
  };
  protoOf(AbstractMap).p1 = function () {
    if (this.f3_1 == null) {
      var tmp = this;
      tmp.f3_1 = new AbstractMap$values$1(this);
    }
    return ensureNotNull(this.f3_1);
  };
  function Companion_6() {
  }
  protoOf(Companion_6).i3 = function (c) {
    var hashCode = 0;
    var _iterator__ex2g4s = c.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp = hashCode;
      var tmp1_elvis_lhs = element == null ? null : hashCode_0(element);
      hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(Companion_6).h3 = function (c, other) {
    if (!(c.j() === other.j()))
      return false;
    return c.i1(other);
  };
  var Companion_instance_6;
  function Companion_getInstance_6() {
    return Companion_instance_6;
  }
  function get_lastIndex_1(_this__u8e3s4) {
    return _this__u8e3s4.j() - 1 | 0;
  }
  function throwIndexOverflow() {
    throw ArithmeticException_init_$Create$_0('Index overflow has happened.');
  }
  function collectionToArrayCommonImpl(collection) {
    if (collection.p()) {
      // Inline function 'kotlin.emptyArray' call
      return [];
    }
    // Inline function 'kotlin.arrayOfNulls' call
    var size = collection.j();
    var destination = Array(size);
    var iterator = collection.g();
    var index = 0;
    while (iterator.h()) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      destination[_unary__edvuaz] = iterator.i();
    }
    return destination;
  }
  function listOf_0(elements) {
    return elements.length > 0 ? asList(elements) : emptyList();
  }
  function get_indices_0(_this__u8e3s4) {
    return numberRangeToNumber(0, _this__u8e3s4.j() - 1 | 0);
  }
  function emptyList() {
    return EmptyList_getInstance();
  }
  function EmptyList() {
    EmptyList_instance = this;
    this.x7_1 = new Long(-1478467534, -1720727600);
  }
  protoOf(EmptyList).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtList) : false) {
      tmp = other.p();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptyList).hashCode = function () {
    return 1;
  };
  protoOf(EmptyList).toString = function () {
    return '[]';
  };
  protoOf(EmptyList).j = function () {
    return 0;
  };
  protoOf(EmptyList).p = function () {
    return true;
  };
  protoOf(EmptyList).y7 = function (element) {
    return false;
  };
  protoOf(EmptyList).h1 = function (element) {
    if (!false)
      return false;
    var tmp;
    if (false) {
      tmp = element;
    } else {
      tmp = THROW_CCE();
    }
    return this.y7(tmp);
  };
  protoOf(EmptyList).o = function (index) {
    throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
  };
  protoOf(EmptyList).z7 = function (element) {
    return -1;
  };
  protoOf(EmptyList).j1 = function (element) {
    if (!false)
      return -1;
    var tmp;
    if (false) {
      tmp = element;
    } else {
      tmp = THROW_CCE();
    }
    return this.z7(tmp);
  };
  protoOf(EmptyList).g = function () {
    return EmptyIterator_instance;
  };
  var EmptyList_instance;
  function EmptyList_getInstance() {
    if (EmptyList_instance == null)
      new EmptyList();
    return EmptyList_instance;
  }
  function EmptyIterator() {
  }
  protoOf(EmptyIterator).h = function () {
    return false;
  };
  protoOf(EmptyIterator).i = function () {
    throw NoSuchElementException_init_$Create$();
  };
  var EmptyIterator_instance;
  function EmptyIterator_getInstance() {
    return EmptyIterator_instance;
  }
  function asCollection(_this__u8e3s4, isVarargs) {
    isVarargs = isVarargs === VOID ? false : isVarargs;
    return new ArrayAsCollection(_this__u8e3s4, isVarargs);
  }
  function ArrayAsCollection(values, isVarargs) {
    this.a8_1 = values;
    this.b8_1 = isVarargs;
  }
  protoOf(ArrayAsCollection).j = function () {
    return this.a8_1.length;
  };
  protoOf(ArrayAsCollection).p = function () {
    // Inline function 'kotlin.collections.isEmpty' call
    return this.a8_1.length === 0;
  };
  protoOf(ArrayAsCollection).g = function () {
    return arrayIterator(this.a8_1);
  };
  function shuffled(_this__u8e3s4, random) {
    // Inline function 'kotlin.apply' call
    var this_0 = toMutableList_1(_this__u8e3s4);
    shuffle(this_0, random);
    return this_0;
  }
  function optimizeReadOnlyList(_this__u8e3s4) {
    switch (_this__u8e3s4.j()) {
      case 0:
        return emptyList();
      case 1:
        return listOf(_this__u8e3s4.o(0));
      default:
        return _this__u8e3s4;
    }
  }
  function collectionSizeOrDefault(_this__u8e3s4, default_0) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.j();
    } else {
      tmp = default_0;
    }
    return tmp;
  }
  function getOrImplicitDefault(_this__u8e3s4, key) {
    if (isInterface(_this__u8e3s4, MapWithDefault))
      return _this__u8e3s4.c8(key);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.getOrElseIfMissing' call
      var value = _this__u8e3s4.o1(key);
      if (value == null && !_this__u8e3s4.m1(key)) {
        throw NoSuchElementException_init_$Create$_0('Key ' + toString_0(key) + ' is missing in the map.');
      } else {
        tmp$ret$0 = value;
        break $l$block_0;
      }
    }
    return tmp$ret$0;
  }
  function MapWithDefault() {
  }
  function getValue(_this__u8e3s4, key) {
    return getOrImplicitDefault(_this__u8e3s4, key);
  }
  function addAll(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection))
      return _this__u8e3s4.n(elements);
    else {
      var result = false;
      var _iterator__ex2g4s = elements.g();
      while (_iterator__ex2g4s.h()) {
        var item = _iterator__ex2g4s.i();
        if (_this__u8e3s4.f(item))
          result = true;
      }
      return result;
    }
  }
  function addAll_0(_this__u8e3s4, elements) {
    return _this__u8e3s4.n(asList(elements));
  }
  function IntIterator() {
  }
  protoOf(IntIterator).i = function () {
    return this.d8();
  };
  function setOf_0(elements) {
    return toSet(elements);
  }
  function emptySet() {
    return EmptySet_getInstance();
  }
  function hashSetOf(elements) {
    return toCollection(elements, HashSet_init_$Create$_0(mapCapacity(elements.length)));
  }
  function EmptySet() {
    EmptySet_instance = this;
    this.e8_1 = new Long(1993859828, 793161749);
  }
  protoOf(EmptySet).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtSet) : false) {
      tmp = other.p();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptySet).hashCode = function () {
    return 0;
  };
  protoOf(EmptySet).toString = function () {
    return '[]';
  };
  protoOf(EmptySet).j = function () {
    return 0;
  };
  protoOf(EmptySet).p = function () {
    return true;
  };
  protoOf(EmptySet).y7 = function (element) {
    return false;
  };
  protoOf(EmptySet).h1 = function (element) {
    if (!false)
      return false;
    var tmp;
    if (false) {
      tmp = element;
    } else {
      tmp = THROW_CCE();
    }
    return this.y7(tmp);
  };
  protoOf(EmptySet).f8 = function (elements) {
    return elements.p();
  };
  protoOf(EmptySet).i1 = function (elements) {
    return this.f8(elements);
  };
  protoOf(EmptySet).g = function () {
    return EmptyIterator_instance;
  };
  var EmptySet_instance;
  function EmptySet_getInstance() {
    if (EmptySet_instance == null)
      new EmptySet();
    return EmptySet_instance;
  }
  function compareValues(a, b) {
    if (a == null)
      return b == null ? 0 : -1;
    if (b == null)
      return 1;
    return compareTo_0((!(a == null) ? isComparable(a) : false) ? a : THROW_CCE(), b);
  }
  function naturalOrder() {
    var tmp = NaturalOrderComparator_instance;
    return isInterface(tmp, Comparator) ? tmp : THROW_CCE();
  }
  function NaturalOrderComparator() {
  }
  protoOf(NaturalOrderComparator).g8 = function (a, b) {
    return compareTo_0(a, b);
  };
  protoOf(NaturalOrderComparator).compare = function (a, b) {
    var tmp = (!(a == null) ? isComparable(a) : false) ? a : THROW_CCE();
    return this.g8(tmp, (!(b == null) ? isComparable(b) : false) ? b : THROW_CCE());
  };
  var NaturalOrderComparator_instance;
  function NaturalOrderComparator_getInstance() {
    return NaturalOrderComparator_instance;
  }
  function EnumEntriesList(entries) {
    AbstractList.call(this);
    this.h8_1 = entries;
  }
  protoOf(EnumEntriesList).j = function () {
    return this.h8_1.length;
  };
  protoOf(EnumEntriesList).o = function (index) {
    Companion_instance_4.s2(index, this.h8_1.length);
    return this.h8_1[index];
  };
  protoOf(EnumEntriesList).i8 = function (element) {
    if (element === null)
      return false;
    var target = getOrNull(this.h8_1, element.s1_1);
    return target === element;
  };
  protoOf(EnumEntriesList).h1 = function (element) {
    if (!(element instanceof Enum))
      return false;
    return this.i8(element instanceof Enum ? element : THROW_CCE());
  };
  protoOf(EnumEntriesList).j8 = function (element) {
    if (element === null)
      return -1;
    var ordinal = element.s1_1;
    var target = getOrNull(this.h8_1, ordinal);
    return target === element ? ordinal : -1;
  };
  protoOf(EnumEntriesList).j1 = function (element) {
    if (!(element instanceof Enum))
      return -1;
    return this.j8(element instanceof Enum ? element : THROW_CCE());
  };
  function enumEntries(entries) {
    return new EnumEntriesList(entries);
  }
  function getProgressionLastElement(start, end, step) {
    var tmp;
    if (step > 0) {
      tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
    } else if (step < 0) {
      tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
    } else {
      throw IllegalArgumentException_init_$Create$_0('Step is zero.');
    }
    return tmp;
  }
  function differenceModulo(a, b, c) {
    return mod(mod(a, c) - mod(b, c) | 0, c);
  }
  function mod(a, b) {
    var mod = a % b | 0;
    return mod >= 0 ? mod : mod + b | 0;
  }
  function Default() {
    Default_instance = this;
    Random.call(this);
    this.k8_1 = defaultPlatformRandom();
  }
  protoOf(Default).l8 = function (bitCount) {
    return this.k8_1.l8(bitCount);
  };
  protoOf(Default).d8 = function () {
    return this.k8_1.d8();
  };
  protoOf(Default).q = function (until) {
    return this.k8_1.q(until);
  };
  protoOf(Default).m8 = function (from, until) {
    return this.k8_1.m8(from, until);
  };
  var Default_instance;
  function Default_getInstance() {
    if (Default_instance == null)
      new Default();
    return Default_instance;
  }
  function Random() {
    Default_getInstance();
  }
  protoOf(Random).d8 = function () {
    return this.l8(32);
  };
  protoOf(Random).q = function (until) {
    return this.m8(0, until);
  };
  protoOf(Random).m8 = function (from, until) {
    checkRangeBounds(from, until);
    var n = until - from | 0;
    if (n > 0 || n === -2147483648) {
      var tmp;
      if ((n & (-n | 0)) === n) {
        var bitCount = fastLog2(n);
        tmp = this.l8(bitCount);
      } else {
        var v;
        do {
          var bits = this.d8() >>> 1 | 0;
          v = bits % n | 0;
        }
         while (((bits - v | 0) + (n - 1 | 0) | 0) < 0);
        tmp = v;
      }
      var rnd = tmp;
      return from + rnd | 0;
    } else {
      while (true) {
        var rnd_0 = this.d8();
        if (from <= rnd_0 ? rnd_0 < until : false)
          return rnd_0;
      }
    }
  };
  function Random_0(seed) {
    return XorWowRandom_init_$Create$(convertToInt(seed), convertToInt(shiftRight(seed, 32)));
  }
  function checkRangeBounds(from, until) {
    // Inline function 'kotlin.require' call
    if (!(until > from)) {
      var message = boundsErrorMessage(from, until);
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return Unit_instance;
  }
  function fastLog2(value) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return 31 - clz32(value) | 0;
  }
  function boundsErrorMessage(from, until) {
    return 'Random range is empty: [' + toString_1(from) + ', ' + toString_1(until) + ').';
  }
  function Random_1(seed) {
    return XorWowRandom_init_$Create$(seed, seed >> 31);
  }
  function takeUpperBits(_this__u8e3s4, bitCount) {
    return (_this__u8e3s4 >>> (32 - bitCount | 0) | 0) & (-bitCount | 0) >> 31;
  }
  function XorWowRandom_init_$Init$(seed1, seed2, $this) {
    XorWowRandom.call($this, seed1, seed2, 0, 0, ~seed1, seed1 << 10 ^ (seed2 >>> 4 | 0));
    return $this;
  }
  function XorWowRandom_init_$Create$(seed1, seed2) {
    return XorWowRandom_init_$Init$(seed1, seed2, objectCreate(protoOf(XorWowRandom)));
  }
  function checkInvariants($this) {
    // Inline function 'kotlin.require' call
    if (!!(($this.n8_1 | $this.o8_1 | $this.p8_1 | $this.q8_1 | $this.r8_1) === 0)) {
      var message = 'Initial state must have at least one non-zero element.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
  }
  function Companion_7() {
    Companion_instance_7 = this;
    this.t8_1 = new Long(0, 0);
  }
  var Companion_instance_7;
  function Companion_getInstance_7() {
    if (Companion_instance_7 == null) {
      Default_getInstance();
      new Companion_7();
    }
    return Companion_instance_7;
  }
  function XorWowRandom(x, y, z, w, v, addend) {
    Companion_getInstance_7();
    Random.call(this);
    this.n8_1 = x;
    this.o8_1 = y;
    this.p8_1 = z;
    this.q8_1 = w;
    this.r8_1 = v;
    this.s8_1 = addend;
    checkInvariants(this);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 64)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.d8();
      }
       while (inductionVariable < 64);
  }
  protoOf(XorWowRandom).d8 = function () {
    var t = this.n8_1;
    t = t ^ (t >>> 2 | 0);
    this.n8_1 = this.o8_1;
    this.o8_1 = this.p8_1;
    this.p8_1 = this.q8_1;
    var v0 = this.r8_1;
    this.q8_1 = v0;
    t = t ^ t << 1 ^ v0 ^ v0 << 4;
    this.r8_1 = t;
    this.s8_1 = this.s8_1 + 362437 | 0;
    return t + this.s8_1 | 0;
  };
  protoOf(XorWowRandom).l8 = function (bitCount) {
    return takeUpperBits(this.d8(), bitCount);
  };
  function Companion_8() {
    Companion_instance_8 = this;
    this.s_1 = new IntRange(1, 0);
  }
  var Companion_instance_8;
  function Companion_getInstance_8() {
    if (Companion_instance_8 == null) {
      Companion_instance_9;
      new Companion_8();
    }
    return Companion_instance_8;
  }
  function IntRange(start, endInclusive) {
    Companion_getInstance_8();
    IntProgression.call(this, start, endInclusive, 1);
  }
  protoOf(IntRange).x8 = function () {
    return this.y8_1;
  };
  protoOf(IntRange).b9 = function () {
    return this.z8_1;
  };
  protoOf(IntRange).p = function () {
    return this.y8_1 > this.z8_1;
  };
  protoOf(IntRange).equals = function (other) {
    var tmp;
    if (other instanceof IntRange) {
      tmp = this.p() && other.p() || (this.y8_1 === other.y8_1 && this.z8_1 === other.z8_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntRange).hashCode = function () {
    return this.p() ? -1 : imul(31, this.y8_1) + this.z8_1 | 0;
  };
  protoOf(IntRange).toString = function () {
    return '' + this.y8_1 + '..' + this.z8_1;
  };
  function IntProgressionIterator(first, last, step) {
    IntIterator.call(this);
    this.c9_1 = step;
    this.d9_1 = last;
    this.e9_1 = this.c9_1 > 0 ? first <= last : first >= last;
    this.f9_1 = this.e9_1 ? first : this.d9_1;
  }
  protoOf(IntProgressionIterator).h = function () {
    return this.e9_1;
  };
  protoOf(IntProgressionIterator).d8 = function () {
    var value = this.f9_1;
    if (value === this.d9_1) {
      if (!this.e9_1)
        throw NoSuchElementException_init_$Create$();
      this.e9_1 = false;
    } else {
      this.f9_1 = this.f9_1 + this.c9_1 | 0;
    }
    return value;
  };
  function Companion_9() {
  }
  protoOf(Companion_9).t = function (rangeStart, rangeEnd, step) {
    return new IntProgression(rangeStart, rangeEnd, step);
  };
  var Companion_instance_9;
  function Companion_getInstance_9() {
    return Companion_instance_9;
  }
  function IntProgression(start, endInclusive, step) {
    if (step === 0)
      throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
    if (step === -2147483648)
      throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
    this.y8_1 = start;
    this.z8_1 = getProgressionLastElement(start, endInclusive, step);
    this.a9_1 = step;
  }
  protoOf(IntProgression).g = function () {
    return new IntProgressionIterator(this.y8_1, this.z8_1, this.a9_1);
  };
  protoOf(IntProgression).p = function () {
    return this.a9_1 > 0 ? this.y8_1 > this.z8_1 : this.y8_1 < this.z8_1;
  };
  protoOf(IntProgression).equals = function (other) {
    var tmp;
    if (other instanceof IntProgression) {
      tmp = this.p() && other.p() || (this.y8_1 === other.y8_1 && this.z8_1 === other.z8_1 && this.a9_1 === other.a9_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntProgression).hashCode = function () {
    return this.p() ? -1 : imul(31, imul(31, this.y8_1) + this.z8_1 | 0) + this.a9_1 | 0;
  };
  protoOf(IntProgression).toString = function () {
    return this.a9_1 > 0 ? '' + this.y8_1 + '..' + this.z8_1 + ' step ' + this.a9_1 : '' + this.y8_1 + ' downTo ' + this.z8_1 + ' step ' + (-this.a9_1 | 0);
  };
  function appendElement(_this__u8e3s4, element, transform) {
    if (!(transform == null))
      _this__u8e3s4.e(transform(element));
    else {
      if (element == null ? true : isCharSequence(element))
        _this__u8e3s4.e(element);
      else {
        if (element instanceof Char)
          _this__u8e3s4.f6(element.v_1);
        else {
          _this__u8e3s4.e(toString_1(element));
        }
      }
    }
  }
  function digitToIntOrNull(_this__u8e3s4) {
    // Inline function 'kotlin.takeIf' call
    var this_0 = digitOf(_this__u8e3s4, 10);
    var tmp;
    if (this_0 >= 0) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    return tmp;
  }
  function equals_0(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (_this__u8e3s4 === other)
      return true;
    if (!ignoreCase)
      return false;
    var thisUpper = uppercaseChar(_this__u8e3s4);
    var otherUpper = uppercaseChar(other);
    var tmp;
    if (thisUpper === otherUpper) {
      tmp = true;
    } else {
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$1 = toString(thisUpper).toLowerCase();
      var tmp_0 = charCodeAt(tmp$ret$1, 0);
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$5 = toString(otherUpper).toLowerCase();
      tmp = tmp_0 === charCodeAt(tmp$ret$5, 0);
    }
    return tmp;
  }
  function toIntOrNull(_this__u8e3s4) {
    return toIntOrNull_0(_this__u8e3s4, 10);
  }
  function numberFormatError(input) {
    throw NumberFormatException_init_$Create$_0("Invalid number format: '" + input + "'");
  }
  function toIntOrNull_0(_this__u8e3s4, radix) {
    checkRadix(radix);
    var length = _this__u8e3s4.length;
    if (length === 0)
      return null;
    var start;
    var isNegative;
    var limit;
    var firstChar = charCodeAt(_this__u8e3s4, 0);
    if (Char__compareTo_impl_ypi4mb(firstChar, _Char___init__impl__6a9atx(48)) < 0) {
      if (length === 1)
        return null;
      start = 1;
      if (firstChar === _Char___init__impl__6a9atx(45)) {
        isNegative = true;
        limit = -2147483648;
      } else if (firstChar === _Char___init__impl__6a9atx(43)) {
        isNegative = false;
        limit = -2147483647;
      } else
        return null;
    } else {
      start = 0;
      isNegative = false;
      limit = -2147483647;
    }
    var limitForMaxRadix = -59652323;
    var limitBeforeMul = limitForMaxRadix;
    var result = 0;
    var inductionVariable = start;
    if (inductionVariable < length)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var digit = digitOf(charCodeAt(_this__u8e3s4, i), radix);
        if (digit < 0)
          return null;
        if (result < limitBeforeMul) {
          if (limitBeforeMul === limitForMaxRadix) {
            limitBeforeMul = limit / radix | 0;
            if (result < limitBeforeMul) {
              return null;
            }
          } else {
            return null;
          }
        }
        result = imul(result, radix);
        if (result < (limit + digit | 0))
          return null;
        result = result - digit | 0;
      }
       while (inductionVariable < length);
    return isNegative ? result : -result | 0;
  }
  function split(_this__u8e3s4, delimiters, ignoreCase, limit) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    limit = limit === VOID ? 0 : limit;
    if (delimiters.length === 1) {
      return split_0(_this__u8e3s4, toString(delimiters[0]), ignoreCase, limit);
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = asIterable(rangesDelimitedBy(_this__u8e3s4, delimiters, VOID, ignoreCase, limit));
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$2 = substring_1(_this__u8e3s4, item);
      destination.f(tmp$ret$2);
    }
    return destination;
  }
  function indexOf_1(_this__u8e3s4, char, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      // Inline function 'kotlin.charArrayOf' call
      var tmp$ret$0 = charArrayOf([char]);
      tmp = indexOfAny(_this__u8e3s4, tmp$ret$0, startIndex, ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(str, startIndex);
    }
    return tmp;
  }
  function padStart(_this__u8e3s4, length, padChar) {
    padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
    return toString_1(padStart_0(isCharSequence(_this__u8e3s4) ? _this__u8e3s4 : THROW_CCE(), length, padChar));
  }
  function regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    if (otherOffset < 0 || thisOffset < 0 || thisOffset > (charSequenceLength(_this__u8e3s4) - length | 0) || otherOffset > (charSequenceLength(other) - length | 0)) {
      return false;
    }
    var inductionVariable = 0;
    if (inductionVariable < length)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals_0(charSequenceGet(_this__u8e3s4, thisOffset + index | 0), charSequenceGet(other, otherOffset + index | 0), ignoreCase))
          return false;
      }
       while (inductionVariable < length);
    return true;
  }
  function split_0(_this__u8e3s4, delimiter, ignoreCase, limit) {
    requireNonNegativeLimit(limit);
    var currentOffset = 0;
    var nextIndex = indexOf_2(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
    if (nextIndex === -1 || limit === 1) {
      return listOf(toString_1(_this__u8e3s4));
    }
    var isLimited = limit > 0;
    var result = ArrayList_init_$Create$_0(isLimited ? coerceAtMost(limit, 10) : 10);
    $l$loop: do {
      var tmp2 = currentOffset;
      // Inline function 'kotlin.text.substring' call
      var endIndex = nextIndex;
      var tmp$ret$0 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex));
      result.f(tmp$ret$0);
      currentOffset = nextIndex + delimiter.length | 0;
      if (isLimited && result.j() === (limit - 1 | 0))
        break $l$loop;
      nextIndex = indexOf_2(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
    }
     while (!(nextIndex === -1));
    var tmp2_0 = currentOffset;
    // Inline function 'kotlin.text.substring' call
    var endIndex_0 = charSequenceLength(_this__u8e3s4);
    var tmp$ret$1 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2_0, endIndex_0));
    result.f(tmp$ret$1);
    return result;
  }
  function rangesDelimitedBy(_this__u8e3s4, delimiters, startIndex, ignoreCase, limit) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    limit = limit === VOID ? 0 : limit;
    requireNonNegativeLimit(limit);
    return new DelimitedRangesSequence(_this__u8e3s4, startIndex, limit, rangesDelimitedBy$lambda(delimiters, ignoreCase));
  }
  function substring_1(_this__u8e3s4, range) {
    return toString_1(charSequenceSubSequence(_this__u8e3s4, range.x8(), range.b9() + 1 | 0));
  }
  function indexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    if (!ignoreCase && chars.length === 1) {
      tmp = typeof _this__u8e3s4 === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var char = single(chars);
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.indexOf(str, startIndex);
    }
    var inductionVariable = coerceAtLeast(startIndex, 0);
    var last = get_lastIndex_2(_this__u8e3s4);
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var charAtIndex = charSequenceGet(_this__u8e3s4, index);
        var tmp$ret$3;
        $l$block: {
          // Inline function 'kotlin.collections.any' call
          var inductionVariable_0 = 0;
          var last_0 = chars.length;
          while (inductionVariable_0 < last_0) {
            var element = chars[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (equals_0(element, charAtIndex, ignoreCase)) {
              tmp$ret$3 = true;
              break $l$block;
            }
          }
          tmp$ret$3 = false;
        }
        if (tmp$ret$3)
          return index;
      }
       while (!(index === last));
    return -1;
  }
  function padStart_0(_this__u8e3s4, length, padChar) {
    padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
    if (length < 0)
      throw IllegalArgumentException_init_$Create$_0('Desired length ' + length + ' is less than zero.');
    if (length <= charSequenceLength(_this__u8e3s4))
      return charSequenceSubSequence(_this__u8e3s4, 0, charSequenceLength(_this__u8e3s4));
    var sb = StringBuilder_init_$Create$(length);
    var inductionVariable = 1;
    var last = length - charSequenceLength(_this__u8e3s4) | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        sb.f6(padChar);
      }
       while (!(i === last));
    sb.e(_this__u8e3s4);
    return sb;
  }
  function requireNonNegativeLimit(limit) {
    // Inline function 'kotlin.require' call
    if (!(limit >= 0)) {
      var message = 'Limit must be non-negative, but was ' + limit;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return Unit_instance;
  }
  function indexOf_2(_this__u8e3s4, string, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      tmp = indexOf_3(_this__u8e3s4, string, startIndex, charSequenceLength(_this__u8e3s4), ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(string, startIndex);
    }
    return tmp;
  }
  function calcNext($this) {
    if ($this.i9_1 < 0) {
      $this.g9_1 = 0;
      $this.j9_1 = null;
    } else {
      var tmp;
      var tmp_0;
      if ($this.l9_1.o9_1 > 0) {
        $this.k9_1 = $this.k9_1 + 1 | 0;
        tmp_0 = $this.k9_1 >= $this.l9_1.o9_1;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = true;
      } else {
        tmp = $this.i9_1 > charSequenceLength($this.l9_1.m9_1);
      }
      if (tmp) {
        $this.j9_1 = numberRangeToNumber($this.h9_1, get_lastIndex_2($this.l9_1.m9_1));
        $this.i9_1 = -1;
      } else {
        var match = $this.l9_1.p9_1($this.l9_1.m9_1, $this.i9_1);
        if (match == null) {
          $this.j9_1 = numberRangeToNumber($this.h9_1, get_lastIndex_2($this.l9_1.m9_1));
          $this.i9_1 = -1;
        } else {
          var index = match.s9();
          var length = match.t9();
          $this.j9_1 = until($this.h9_1, index);
          $this.h9_1 = index + length | 0;
          $this.i9_1 = $this.h9_1 + (length === 0 ? 1 : 0) | 0;
        }
      }
      $this.g9_1 = 1;
    }
  }
  function DelimitedRangesSequence$iterator$1(this$0) {
    this.l9_1 = this$0;
    this.g9_1 = -1;
    this.h9_1 = coerceIn(this$0.n9_1, 0, charSequenceLength(this$0.m9_1));
    this.i9_1 = this.h9_1;
    this.j9_1 = null;
    this.k9_1 = 0;
  }
  protoOf(DelimitedRangesSequence$iterator$1).i = function () {
    if (this.g9_1 === -1) {
      calcNext(this);
    }
    if (this.g9_1 === 0)
      throw NoSuchElementException_init_$Create$();
    var tmp = this.j9_1;
    var result = tmp instanceof IntRange ? tmp : THROW_CCE();
    this.j9_1 = null;
    this.g9_1 = -1;
    return result;
  };
  protoOf(DelimitedRangesSequence$iterator$1).h = function () {
    if (this.g9_1 === -1) {
      calcNext(this);
    }
    return this.g9_1 === 1;
  };
  function DelimitedRangesSequence(input, startIndex, limit, getNextMatch) {
    this.m9_1 = input;
    this.n9_1 = startIndex;
    this.o9_1 = limit;
    this.p9_1 = getNextMatch;
  }
  protoOf(DelimitedRangesSequence).g = function () {
    return new DelimitedRangesSequence$iterator$1(this);
  };
  function get_lastIndex_2(_this__u8e3s4) {
    return charSequenceLength(_this__u8e3s4) - 1 | 0;
  }
  function indexOf_3(_this__u8e3s4, other, startIndex, endIndex, ignoreCase, last) {
    last = last === VOID ? false : last;
    var indices = !last ? numberRangeToNumber(coerceAtLeast(startIndex, 0), coerceAtMost(endIndex, charSequenceLength(_this__u8e3s4))) : downTo(coerceAtMost(startIndex, get_lastIndex_2(_this__u8e3s4)), coerceAtLeast(endIndex, 0));
    var tmp;
    if (typeof _this__u8e3s4 === 'string') {
      tmp = typeof other === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var inductionVariable = indices.y8_1;
      var last_0 = indices.z8_1;
      var step = indices.a9_1;
      if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + step | 0;
          if (regionMatches(other, 0, _this__u8e3s4, index, other.length, ignoreCase))
            return index;
        }
         while (!(index === last_0));
    } else {
      var inductionVariable_0 = indices.y8_1;
      var last_1 = indices.z8_1;
      var step_0 = indices.a9_1;
      if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + step_0 | 0;
          if (regionMatchesImpl(other, 0, _this__u8e3s4, index_0, charSequenceLength(other), ignoreCase))
            return index_0;
        }
         while (!(index_0 === last_1));
    }
    return -1;
  }
  function isBlank(_this__u8e3s4) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.text.all' call
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(_this__u8e3s4)) {
        var element = charSequenceGet(_this__u8e3s4, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        if (!isWhitespace(element)) {
          tmp$ret$0 = false;
          break $l$block;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  function rangesDelimitedBy$lambda($delimiters, $ignoreCase) {
    return function ($this$DelimitedRangesSequence, currentIndex) {
      // Inline function 'kotlin.let' call
      var it = indexOfAny($this$DelimitedRangesSequence, $delimiters, currentIndex, $ignoreCase);
      return it < 0 ? null : to(it, 1);
    };
  }
  function _Duration___init__impl__kdtzql(rawValue) {
    return rawValue;
  }
  function _get_rawValue__5zfu4e($this) {
    return $this;
  }
  function _get_value__a43j40_0($this) {
    return shiftRight(_get_rawValue__5zfu4e($this), 1);
  }
  function isInNanos($this) {
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    return (convertToInt(_get_rawValue__5zfu4e($this)) & 1) === 0;
  }
  function isInMillis($this) {
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    return (convertToInt(_get_rawValue__5zfu4e($this)) & 1) === 1;
  }
  function _get_storageUnit__szjgha($this) {
    return isInNanos($this) ? DurationUnit_NANOSECONDS_getInstance() : DurationUnit_MILLISECONDS_getInstance();
  }
  function Companion_10() {
    Companion_instance_10 = this;
    this.n7_1 = _Duration___init__impl__kdtzql(new Long(0, 0));
    this.o7_1 = durationOfMillis(new Long(-1, 1073741823));
    this.p7_1 = durationOfMillis(new Long(1, -1073741824));
    this.q7_1 = new Long(-16162, 2147483647);
    this.r7_1 = _Duration___init__impl__kdtzql(new Long(-16162, 2147483647));
  }
  protoOf(Companion_10).u9 = function (rawValue) {
    // Inline function 'kotlin.apply' call
    var this_0 = new Duration(_Duration___init__impl__kdtzql(rawValue));
    var $this$apply = this_0.m7_1;
    // Inline function 'kotlin.time.durationAssertionsEnabled' call
    if (true) {
      if (isInNanos($this$apply)) {
        var containsArg = _get_value__a43j40_0($this$apply);
        if (!(compare(new Long(387905, -1073741824), containsArg) <= 0 ? compare(containsArg, new Long(-387905, 1073741823)) <= 0 : false))
          throw AssertionError_init_$Create$_0(_get_value__a43j40_0($this$apply).toString() + ' ns is out of nanoseconds range');
      } else {
        var tmp;
        // Inline function 'kotlin.time.isFiniteMillis' call
        var this_1 = _get_value__a43j40_0($this$apply);
        if (!(compare(new Long(1, -1073741824), this_1) < 0 && compare(this_1, new Long(-1, 1073741823)) < 0)) {
          // Inline function 'kotlin.time.isInfiniteMillis' call
          var this_2 = _get_value__a43j40_0($this$apply);
          tmp = !(equalsLong(this_2, new Long(-1, 1073741823)) || equalsLong(this_2, new Long(1, -1073741824)));
        } else {
          tmp = false;
        }
        if (tmp)
          throw AssertionError_init_$Create$_0(_get_value__a43j40_0($this$apply).toString() + ' ms is out of milliseconds range');
        var containsArg_0 = _get_value__a43j40_0($this$apply);
        if (compare(new Long(1108857478, -1074), containsArg_0) <= 0 ? compare(containsArg_0, new Long(-1108857478, 1073)) <= 0 : false)
          throw AssertionError_init_$Create$_0(_get_value__a43j40_0($this$apply).toString() + ' ms is denormalized');
      }
    }
    return this_0.m7_1;
  };
  var Companion_instance_10;
  function Companion_getInstance_10() {
    if (Companion_instance_10 == null)
      new Companion_10();
    return Companion_instance_10;
  }
  function Duration__unaryMinus_impl_x2k1y0($this) {
    var tmp = negate(_get_value__a43j40_0($this));
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    var tmp$ret$0 = convertToInt(_get_rawValue__5zfu4e($this)) & 1;
    return durationOf(tmp, tmp$ret$0);
  }
  function Duration__plus_impl_yu9v8f($this, other) {
    var tmp;
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    var tmp_0 = convertToInt(_get_rawValue__5zfu4e($this)) & 1;
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    if (tmp_0 === (convertToInt(_get_rawValue__5zfu4e(other)) & 1)) {
      var tmp_1;
      if (isInNanos($this)) {
        tmp_1 = durationOfNanosNormalized(add(_get_value__a43j40_0($this), _get_value__a43j40_0(other)));
      } else {
        // Inline function 'kotlin.let' call
        var it = addMillisWithoutOverflow(_get_value__a43j40_0($this), _get_value__a43j40_0(other));
        var tmp_2;
        if (equalsLong(it, new Long(-16162, 2147483647))) {
          throw IllegalArgumentException_init_$Create$_0('Summing infinite durations of different signs yields an undefined result.');
        } else {
          // Inline function 'kotlin.time.isInfiniteMillis' call
          if (equalsLong(it, new Long(-1, 1073741823)) || equalsLong(it, new Long(1, -1073741824))) {
            tmp_2 = durationOfMillis(it);
          } else {
            tmp_2 = durationOfMillisNormalized(it);
          }
        }
        tmp_1 = tmp_2;
      }
      tmp = tmp_1;
    } else {
      if (isInMillis($this)) {
        tmp = addValuesMixedRanges($this, _get_value__a43j40_0($this), _get_value__a43j40_0(other));
      } else {
        tmp = addValuesMixedRanges($this, _get_value__a43j40_0(other), _get_value__a43j40_0($this));
      }
    }
    return tmp;
  }
  function addValuesMixedRanges($this, thisMillis, otherNanos) {
    var otherMillis = nanosToMillis(otherNanos);
    var resultMillis = addMillisWithoutOverflow(thisMillis, otherMillis);
    var tmp;
    if (compare(new Long(1108857478, -1074), resultMillis) <= 0 ? compare(resultMillis, new Long(-1108857478, 1073)) <= 0 : false) {
      var otherNanoRemainder = subtract(otherNanos, millisToNanos(otherMillis));
      tmp = durationOfNanos(add(millisToNanos(resultMillis), otherNanoRemainder));
    } else {
      tmp = durationOfMillis(resultMillis);
    }
    return tmp;
  }
  function Duration__isNegative_impl_pbysfa($this) {
    return compare(_get_rawValue__5zfu4e($this), new Long(0, 0)) < 0;
  }
  function Duration__isInfinite_impl_tsn9y3($this) {
    return equalsLong(_get_rawValue__5zfu4e($this), _get_rawValue__5zfu4e(Companion_getInstance_10().o7_1)) || equalsLong(_get_rawValue__5zfu4e($this), _get_rawValue__5zfu4e(Companion_getInstance_10().p7_1));
  }
  function _Duration___get_absoluteValue__impl__vr7i6w($this) {
    return Duration__isNegative_impl_pbysfa($this) ? Duration__unaryMinus_impl_x2k1y0($this) : $this;
  }
  function Duration__compareTo_impl_pchp0f($this, other) {
    var compareBits = bitwiseXor(_get_rawValue__5zfu4e($this), _get_rawValue__5zfu4e(other));
    if (compare(compareBits, new Long(0, 0)) < 0 || (convertToInt(compareBits) & 1) === 0)
      return _get_rawValue__5zfu4e($this).a2(_get_rawValue__5zfu4e(other));
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    var tmp = convertToInt(_get_rawValue__5zfu4e($this)) & 1;
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    var r = tmp - (convertToInt(_get_rawValue__5zfu4e(other)) & 1) | 0;
    return Duration__isNegative_impl_pbysfa($this) ? -r | 0 : r;
  }
  function Duration__compareTo_impl_pchp0f_0($this, other) {
    return Duration__compareTo_impl_pchp0f($this.m7_1, other instanceof Duration ? other.m7_1 : THROW_CCE());
  }
  function _Duration___get_hoursComponent__impl__7hllxa($this) {
    var tmp;
    if (Duration__isInfinite_impl_tsn9y3($this)) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.Long.rem' call
      var this_0 = _Duration___get_inWholeHours__impl__kb9f3j($this);
      var tmp$ret$0 = modulo(this_0, fromInt(24));
      tmp = convertToInt(tmp$ret$0);
    }
    return tmp;
  }
  function _Duration___get_minutesComponent__impl__ctvd8u($this) {
    var tmp;
    if (Duration__isInfinite_impl_tsn9y3($this)) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.Long.rem' call
      var this_0 = _Duration___get_inWholeMinutes__impl__dognoh($this);
      var tmp$ret$0 = modulo(this_0, fromInt(60));
      tmp = convertToInt(tmp$ret$0);
    }
    return tmp;
  }
  function _Duration___get_secondsComponent__impl__if34a6($this) {
    var tmp;
    if (Duration__isInfinite_impl_tsn9y3($this)) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.Long.rem' call
      var this_0 = _Duration___get_inWholeSeconds__impl__hpy7b3($this);
      var tmp$ret$0 = modulo(this_0, fromInt(60));
      tmp = convertToInt(tmp$ret$0);
    }
    return tmp;
  }
  function _Duration___get_nanosecondsComponent__impl__nh19kq($this) {
    var tmp;
    if (Duration__isInfinite_impl_tsn9y3($this)) {
      tmp = 0;
    } else if (isInMillis($this)) {
      // Inline function 'kotlin.Long.rem' call
      var this_0 = _get_value__a43j40_0($this);
      var tmp$ret$0 = modulo(this_0, fromInt(1000));
      tmp = convertToInt(millisToNanos(tmp$ret$0));
    } else {
      var tmp0 = _get_value__a43j40_0($this);
      // Inline function 'kotlin.Long.rem' call
      var other = 1000000000;
      var tmp$ret$1 = modulo(tmp0, fromInt(other));
      tmp = convertToInt(tmp$ret$1);
    }
    return tmp;
  }
  function Duration__toLong_impl_shr43i($this, unit) {
    var tmp0_subject = _get_rawValue__5zfu4e($this);
    return equalsLong(tmp0_subject, _get_rawValue__5zfu4e(Companion_getInstance_10().o7_1)) ? new Long(-1, 2147483647) : equalsLong(tmp0_subject, _get_rawValue__5zfu4e(Companion_getInstance_10().p7_1)) ? new Long(0, -2147483648) : convertDurationUnit_0(_get_value__a43j40_0($this), _get_storageUnit__szjgha($this), unit);
  }
  function _Duration___get_inWholeDays__impl__7bvpxz($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_DAYS_getInstance());
  }
  function _Duration___get_inWholeHours__impl__kb9f3j($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_HOURS_getInstance());
  }
  function _Duration___get_inWholeMinutes__impl__dognoh($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_MINUTES_getInstance());
  }
  function _Duration___get_inWholeSeconds__impl__hpy7b3($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_SECONDS_getInstance());
  }
  function _Duration___get_inWholeMicroseconds__impl__8oe8vv($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_MICROSECONDS_getInstance());
  }
  function Duration__toString_impl_8d916b($this) {
    var tmp0_subject = _get_rawValue__5zfu4e($this);
    var tmp;
    if (equalsLong(tmp0_subject, new Long(0, 0))) {
      tmp = '0s';
    } else if (equalsLong(tmp0_subject, _get_rawValue__5zfu4e(Companion_getInstance_10().o7_1))) {
      tmp = 'Infinity';
    } else if (equalsLong(tmp0_subject, _get_rawValue__5zfu4e(Companion_getInstance_10().p7_1))) {
      tmp = '-Infinity';
    } else {
      var isNegative = Duration__isNegative_impl_pbysfa($this);
      // Inline function 'kotlin.text.buildString' call
      // Inline function 'kotlin.apply' call
      var this_0 = StringBuilder_init_$Create$_0();
      if (isNegative) {
        this_0.f6(_Char___init__impl__6a9atx(45));
      }
      // Inline function 'kotlin.time.Duration.toComponents' call
      var this_1 = _Duration___get_absoluteValue__impl__vr7i6w($this);
      var tmp0 = _Duration___get_inWholeDays__impl__7bvpxz(this_1);
      var tmp2 = _Duration___get_hoursComponent__impl__7hllxa(this_1);
      var tmp4 = _Duration___get_minutesComponent__impl__ctvd8u(this_1);
      var tmp6 = _Duration___get_secondsComponent__impl__if34a6(this_1);
      var nanoseconds = _Duration___get_nanosecondsComponent__impl__nh19kq(this_1);
      var hasDays = !equalsLong(tmp0, new Long(0, 0));
      var hasHours = !(tmp2 === 0);
      var hasMinutes = !(tmp4 === 0);
      var hasSeconds = !(tmp6 === 0) || !(nanoseconds === 0);
      var components = 0;
      if (hasDays) {
        this_0.w6(tmp0).f6(_Char___init__impl__6a9atx(100));
        components = components + 1 | 0;
      }
      if (hasHours || (hasDays && (hasMinutes || hasSeconds))) {
        var _unary__edvuaz = components;
        components = _unary__edvuaz + 1 | 0;
        if (_unary__edvuaz > 0) {
          this_0.f6(_Char___init__impl__6a9atx(32));
        }
        this_0.v6(tmp2).f6(_Char___init__impl__6a9atx(104));
      }
      if (hasMinutes || (hasSeconds && (hasHours || hasDays))) {
        var _unary__edvuaz_0 = components;
        components = _unary__edvuaz_0 + 1 | 0;
        if (_unary__edvuaz_0 > 0) {
          this_0.f6(_Char___init__impl__6a9atx(32));
        }
        this_0.v6(tmp4).f6(_Char___init__impl__6a9atx(109));
      }
      if (hasSeconds) {
        var _unary__edvuaz_1 = components;
        components = _unary__edvuaz_1 + 1 | 0;
        if (_unary__edvuaz_1 > 0) {
          this_0.f6(_Char___init__impl__6a9atx(32));
        }
        if (!(tmp6 === 0) || hasDays || hasHours || hasMinutes) {
          appendFractional($this, this_0, tmp6, nanoseconds, 9, 's', false);
        } else if (nanoseconds >= 1000000) {
          appendFractional($this, this_0, nanoseconds / 1000000 | 0, nanoseconds % 1000000 | 0, 6, 'ms', false);
        } else if (nanoseconds >= 1000) {
          appendFractional($this, this_0, nanoseconds / 1000 | 0, nanoseconds % 1000 | 0, 3, 'us', false);
        } else
          this_0.v6(nanoseconds).e6('ns');
      }
      if (isNegative && components > 1) {
        this_0.x6(1, _Char___init__impl__6a9atx(40)).f6(_Char___init__impl__6a9atx(41));
      }
      tmp = this_0.toString();
    }
    return tmp;
  }
  function appendFractional($this, $receiver, whole, fractional, fractionalSize, unit, isoZeroes) {
    $receiver.v6(whole);
    if (!(fractional === 0)) {
      $receiver.f6(_Char___init__impl__6a9atx(46));
      var fracString = padStart(fractional.toString(), fractionalSize, _Char___init__impl__6a9atx(48));
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlin.text.indexOfLast' call
        var inductionVariable = charSequenceLength(fracString) - 1 | 0;
        if (0 <= inductionVariable)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + -1 | 0;
            if (!(charSequenceGet(fracString, index) === _Char___init__impl__6a9atx(48))) {
              tmp$ret$0 = index;
              break $l$block;
            }
          }
           while (0 <= inductionVariable);
        tmp$ret$0 = -1;
      }
      var nonZeroDigits = tmp$ret$0 + 1 | 0;
      if (!isoZeroes && nonZeroDigits < 3) {
        // Inline function 'kotlin.text.appendRange' call
        $receiver.y6(fracString, 0, nonZeroDigits);
      } else {
        // Inline function 'kotlin.text.appendRange' call
        var endIndex = imul((nonZeroDigits + 2 | 0) / 3 | 0, 3);
        $receiver.y6(fracString, 0, endIndex);
      }
    }
    $receiver.e6(unit);
  }
  function Duration__hashCode_impl_u4exz6($this) {
    return $this.hashCode();
  }
  function Duration__equals_impl_ygj6w6($this, other) {
    if (!(other instanceof Duration))
      return false;
    var tmp0_other_with_cast = other.m7_1;
    if (!equalsLong($this, tmp0_other_with_cast))
      return false;
    return true;
  }
  function Duration(rawValue) {
    Companion_getInstance_10();
    this.m7_1 = rawValue;
  }
  protoOf(Duration).v9 = function (other) {
    return Duration__compareTo_impl_pchp0f(this.m7_1, other);
  };
  protoOf(Duration).d = function (other) {
    return Duration__compareTo_impl_pchp0f_0(this, other);
  };
  protoOf(Duration).toString = function () {
    return Duration__toString_impl_8d916b(this.m7_1);
  };
  protoOf(Duration).hashCode = function () {
    return Duration__hashCode_impl_u4exz6(this.m7_1);
  };
  protoOf(Duration).equals = function (other) {
    return Duration__equals_impl_ygj6w6(this.m7_1, other);
  };
  function durationOfMillis(normalMillis) {
    var tmp = Companion_getInstance_10();
    // Inline function 'kotlin.Long.plus' call
    var this_0 = shiftLeft(normalMillis, 1);
    var tmp$ret$0 = add(this_0, fromInt(1));
    return tmp.u9(tmp$ret$0);
  }
  function toDuration(_this__u8e3s4, unit) {
    var valueInNs = convertDurationUnit(_this__u8e3s4, unit, DurationUnit_NANOSECONDS_getInstance());
    // Inline function 'kotlin.require' call
    if (!!isNaN_0(valueInNs)) {
      var message = 'Duration value cannot be NaN.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var nanos = roundToLong(valueInNs);
    var tmp;
    if (compare(new Long(387905, -1073741824), nanos) <= 0 ? compare(nanos, new Long(-387905, 1073741823)) <= 0 : false) {
      tmp = durationOfNanos(nanos);
    } else {
      var millis = roundToLong(convertDurationUnit(_this__u8e3s4, unit, DurationUnit_MILLISECONDS_getInstance()));
      tmp = durationOfMillisNormalized(millis);
    }
    return tmp;
  }
  function durationOf(normalValue, unitDiscriminator) {
    var tmp = Companion_getInstance_10();
    // Inline function 'kotlin.Long.plus' call
    var this_0 = shiftLeft(normalValue, 1);
    var tmp$ret$0 = add(this_0, fromInt(unitDiscriminator));
    return tmp.u9(tmp$ret$0);
  }
  function durationOfNanosNormalized(nanos) {
    var tmp;
    if (compare(new Long(387905, -1073741824), nanos) <= 0 ? compare(nanos, new Long(-387905, 1073741823)) <= 0 : false) {
      tmp = durationOfNanos(nanos);
    } else {
      tmp = durationOfMillis(nanosToMillis(nanos));
    }
    return tmp;
  }
  function addMillisWithoutOverflow(_this__u8e3s4, other) {
    var tmp;
    // Inline function 'kotlin.time.isInfiniteMillis' call
    if (equalsLong(_this__u8e3s4, new Long(-1, 1073741823)) || equalsLong(_this__u8e3s4, new Long(1, -1073741824))) {
      var tmp_0;
      var tmp_1;
      // Inline function 'kotlin.time.isFiniteMillis' call
      if (compare(new Long(1, -1073741824), other) < 0 && compare(other, new Long(-1, 1073741823)) < 0) {
        tmp_1 = true;
      } else {
        // Inline function 'kotlin.time.sameSign' call
        tmp_1 = compare(bitwiseXor(_this__u8e3s4, other), new Long(0, 0)) >= 0;
      }
      if (tmp_1) {
        tmp_0 = _this__u8e3s4;
      } else {
        tmp_0 = new Long(-16162, 2147483647);
      }
      tmp = tmp_0;
    } else {
      // Inline function 'kotlin.time.isInfiniteMillis' call
      if (equalsLong(other, new Long(-1, 1073741823)) || equalsLong(other, new Long(1, -1073741824))) {
        tmp = other;
      } else {
        tmp = coerceIn_1(add(_this__u8e3s4, other), new Long(1, -1073741824), new Long(-1, 1073741823));
      }
    }
    return tmp;
  }
  function durationOfMillisNormalized(millis) {
    var tmp;
    if (compare(new Long(1108857478, -1074), millis) <= 0 ? compare(millis, new Long(-1108857478, 1073)) <= 0 : false) {
      tmp = durationOfNanos(millisToNanos(millis));
    } else {
      tmp = durationOfMillis(coerceIn_1(millis, new Long(1, -1073741824), new Long(-1, 1073741823)));
    }
    return tmp;
  }
  function nanosToMillis(nanos) {
    // Inline function 'kotlin.Long.div' call
    return divide(nanos, fromInt(1000000));
  }
  function millisToNanos(millis) {
    // Inline function 'kotlin.Long.times' call
    return multiply(millis, fromInt(1000000));
  }
  function durationOfNanos(normalNanos) {
    return Companion_getInstance_10().u9(shiftLeft(normalNanos, 1));
  }
  function _ValueTimeMark___init__impl__uyfl2m(reading) {
    return reading;
  }
  function _ValueTimeMark___get_reading__impl__5qz8rd($this) {
    return $this;
  }
  function ValueTimeMark__elapsedNow_impl_eonqvs($this) {
    return MonotonicTimeSource_getInstance().i7($this);
  }
  function ValueTimeMark__minus_impl_f87sko($this, other) {
    if (!(other instanceof ValueTimeMark))
      throw IllegalArgumentException_init_$Create$_0('Subtracting or comparing time marks from different time sources is not possible: ' + ValueTimeMark__toString_impl_ow3ax6($this) + ' and ' + toString_1(other));
    return ValueTimeMark__minus_impl_f87sko_0($this, other.w9_1);
  }
  function ValueTimeMark__minus_impl_f87sko_0($this, other) {
    return MonotonicTimeSource_getInstance().j7($this, other);
  }
  function ValueTimeMark__toString_impl_ow3ax6($this) {
    return 'ValueTimeMark(reading=' + toString_1($this) + ')';
  }
  function ValueTimeMark__hashCode_impl_oduu93($this) {
    return hashCode_0($this);
  }
  function ValueTimeMark__equals_impl_uc54jh($this, other) {
    if (!(other instanceof ValueTimeMark))
      return false;
    var tmp0_other_with_cast = other.w9_1;
    if (!equals($this, tmp0_other_with_cast))
      return false;
    return true;
  }
  function ValueTimeMark__compareTo_impl_uoccns($this, other) {
    return $this.x9((!(other == null) ? isInterface(other, ComparableTimeMark) : false) ? other : THROW_CCE());
  }
  function ValueTimeMark(reading) {
    this.w9_1 = reading;
  }
  protoOf(ValueTimeMark).y9 = function (other) {
    return ValueTimeMark__minus_impl_f87sko(this.w9_1, other);
  };
  protoOf(ValueTimeMark).toString = function () {
    return ValueTimeMark__toString_impl_ow3ax6(this.w9_1);
  };
  protoOf(ValueTimeMark).hashCode = function () {
    return ValueTimeMark__hashCode_impl_oduu93(this.w9_1);
  };
  protoOf(ValueTimeMark).equals = function (other) {
    return ValueTimeMark__equals_impl_uc54jh(this.w9_1, other);
  };
  protoOf(ValueTimeMark).d = function (other) {
    return ValueTimeMark__compareTo_impl_uoccns(this, other);
  };
  function Monotonic() {
  }
  protoOf(Monotonic).g7 = function () {
    return MonotonicTimeSource_getInstance().g7();
  };
  protoOf(Monotonic).toString = function () {
    return toString_1(MonotonicTimeSource_getInstance());
  };
  var Monotonic_instance;
  function Monotonic_getInstance() {
    return Monotonic_instance;
  }
  function ComparableTimeMark() {
  }
  function UnsafeLazyImpl(initializer) {
    this.z9_1 = initializer;
    this.aa_1 = UNINITIALIZED_VALUE_instance;
  }
  protoOf(UnsafeLazyImpl).l1 = function () {
    if (this.aa_1 === UNINITIALIZED_VALUE_instance) {
      this.aa_1 = ensureNotNull(this.z9_1)();
      this.z9_1 = null;
    }
    return this.aa_1;
  };
  protoOf(UnsafeLazyImpl).ba = function () {
    return !(this.aa_1 === UNINITIALIZED_VALUE_instance);
  };
  protoOf(UnsafeLazyImpl).toString = function () {
    return this.ba() ? toString_0(this.l1()) : 'Lazy value not initialized yet.';
  };
  function UNINITIALIZED_VALUE() {
  }
  var UNINITIALIZED_VALUE_instance;
  function UNINITIALIZED_VALUE_getInstance() {
    return UNINITIALIZED_VALUE_instance;
  }
  function Pair(first, second) {
    this.q9_1 = first;
    this.r9_1 = second;
  }
  protoOf(Pair).toString = function () {
    return '(' + toString_0(this.q9_1) + ', ' + toString_0(this.r9_1) + ')';
  };
  protoOf(Pair).s9 = function () {
    return this.q9_1;
  };
  protoOf(Pair).t9 = function () {
    return this.r9_1;
  };
  protoOf(Pair).hashCode = function () {
    var result = this.q9_1 == null ? 0 : hashCode_0(this.q9_1);
    result = imul(result, 31) + (this.r9_1 == null ? 0 : hashCode_0(this.r9_1)) | 0;
    return result;
  };
  protoOf(Pair).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Pair))
      return false;
    if (!equals(this.q9_1, other.q9_1))
      return false;
    if (!equals(this.r9_1, other.r9_1))
      return false;
    return true;
  };
  function to(_this__u8e3s4, that) {
    return new Pair(_this__u8e3s4, that);
  }
  function _UInt___init__impl__l7qpdl(data) {
    return data;
  }
  function _UInt___get_data__impl__f0vqqw($this) {
    return $this;
  }
  function _UShort___init__impl__jigrne(data) {
    return data;
  }
  function _UShort___get_data__impl__g0245($this) {
    return $this;
  }
  function toString_4(_this__u8e3s4, radix) {
    // Inline function 'kotlin.UInt.toInt' call
    var tmp0 = _UInt___get_data__impl__f0vqqw(_this__u8e3s4);
    // Inline function 'kotlin.uintToString' call
    var base = checkRadix(radix);
    // Inline function 'kotlin.uintToDouble' call
    return (tmp0 >>> 0).toString(base);
  }
  function lot($this, m) {
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = $this.ga_1;
    var value = this_0.o1(m);
    var tmp;
    if (value == null) {
      var answer = Pack_instance.xb($this.ca_1(m.vb_1 + '.bin'));
      this_0.d3(m, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    return tmp;
  }
  function index($this, m, n) {
    var t = $this.yb(m);
    var tmp;
    if (n <= t) {
      tmp = n - 1 | 0;
    } else {
      var from = t / 3 | 0;
      tmp = from + (((n - t | 0) - 1 | 0) % (t - from | 0) | 0) | 0;
    }
    return tmp;
  }
  function wind($this, rest) {
    var tmp = $this.eb_1;
    var p = tmp instanceof LotPlay ? tmp : null;
    $this.hb_1 = (!(p == null) && $this.ja_1 >= 6 && $this.ea_1.ac('clock', true));
    var tmp_0 = $this;
    var tmp_1;
    if (p == null) {
      tmp_1 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_1 = timeFor(p.lc_1.cc_1.j());
    }
    var tmp1_elvis_lhs = tmp_1;
    tmp_0.jb_1 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    var tmp_2 = $this;
    tmp_2.ib_1 = rest == null ? $this.jb_1 : rest;
    $this.kb_1 = false;
    $this.lb_1 = 0;
    $this.mb_1 = 0;
    $this.nb_1 = -1;
  }
  function run($this, dt, p) {
    var tmp;
    var tmp_0;
    var tmp_1;
    var tmp_2;
    var tmp_3;
    var tmp_4;
    var tmp_5;
    var tmp_6;
    var tmp_7;
    if (!$this.hb_1) {
      tmp_7 = true;
    } else {
      // Inline function 'kotlin.text.isEmpty' call
      var this_0 = $this.ka_1;
      tmp_7 = charSequenceLength(this_0) === 0;
    }
    if (tmp_7) {
      tmp_6 = true;
    } else {
      tmp_6 = !(p instanceof LotPlay);
    }
    if (tmp_6) {
      tmp_5 = true;
    } else {
      tmp_5 = p.ic_1.td();
    }
    if (tmp_5) {
      tmp_4 = true;
    } else {
      tmp_4 = p.ic_1.ud();
    }
    if (tmp_4) {
      tmp_3 = true;
    } else {
      tmp_3 = !($this.ma_1 == null);
    }
    if (tmp_3) {
      tmp_2 = true;
    } else {
      tmp_2 = $this.na_1;
    }
    if (tmp_2) {
      tmp_1 = true;
    } else {
      tmp_1 = $this.fa_1.se_1;
    }
    if (tmp_1) {
      tmp_0 = true;
    } else {
      tmp_0 = $this.fa_1.he_1;
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = $this.ua_1;
    }
    if (tmp)
      return Unit_instance;
    $this.ib_1 = coerceAtLeast_0($this.ib_1 - dt, 0.0);
    var s = seconds($this);
    if (!(s === $this.nb_1)) {
      $this.nb_1 = s;
      $this.lh();
    }
    if ($this.ib_1 <= 0.0) {
      $this.kb_1 = true;
      $this.ha_1 = Phase_STUCK_getInstance();
      $this.fa_1.re_1 = -1;
      $this.wa_1 = -1;
      $this.mh();
      $this.da_1.nh(Cue_STUCK_getInstance(), 0, 0.0);
      $this.lh();
    }
  }
  function seconds($this) {
    // Inline function 'kotlin.math.ceil' call
    var x = $this.ib_1;
    var tmp$ret$0 = Math.ceil(x);
    return numberToInt(tmp$ret$0);
  }
  function show($this, p) {
    $this.xa_1 = 1.1;
    if (p.td() || p.ud()) {
      $this.oh($this.ia_1);
      return Unit_instance;
    }
    var tmp;
    if (p instanceof LotPlay) {
      tmp = p.ph();
    } else {
      tmp = false;
    }
    if (tmp) {
      // Inline function 'kotlin.let' call
      var it = Bots_instance.rh(p.ic_1, $this.za_1);
      if (it >= 0) {
        p.sh(it);
      }
    }
  }
  function pour($this, n, past) {
    var spec = Companion_instance_21.wh(n);
    var seed = Companion_instance_21.xh(n);
    var at = indexOf_1(past, _Char___init__impl__6a9atx(47));
    var old = at > 0 ? Companion_instance_17.ji(spec, seed, substring_0(past, at + 1 | 0)) : null;
    var tmp = $this;
    var tmp_0;
    if (!(old == null)) {
      var tmp0_elvis_lhs = toIntOrNull(substring(past, 0, at));
      tmp_0 = tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs;
    } else {
      tmp_0 = 0;
    }
    tmp.la_1 = tmp_0;
    if (!(old == null)) {
      $this.ka_1.f6(_Char___init__impl__6a9atx(98));
    }
    var p = new DropPlay(old == null ? new PitGame(spec, seed) : old);
    $this.eb_1 = p;
    wind($this, null);
    $this.gb_1 = 0;
    $this.fb_1 = n === 1 ? 1 : 0;
    $this.ob_1 = false;
    $this.xa_1 = 1.0;
    $this.fa_1.ki(p);
    $this.lh();
  }
  function news($this, l) {
    var tmp;
    if (news$new($this, l, 'met_key', Game$news$lambda)) {
      tmp = 2;
    } else {
      if (news$new($this, l, 'met_pair', Game$news$lambda_0)) {
        tmp = 3;
      } else {
        if (news$new($this, l, 'met_ice', Game$news$lambda_1)) {
          tmp = 4;
        } else {
          if (news$new($this, l, 'met_hidden', Game$news$lambda_2)) {
            tmp = 5;
          } else {
            return 0;
          }
        }
      }
    }
    var k = tmp;
    $this.ea_1.li(listOf_0(['met_key', 'met_pair', 'met_ice', 'met_hidden']).o(k - 2 | 0), false, true);
    return k;
  }
  function clear($this) {
    choosing($this, false);
    $this.ma_1 = null;
    $this.na_1 = false;
    $this.ra_1 = Note_NONE_getInstance();
    $this.wa_1 = -1;
    $this.ua_1 = false;
    $this.ya_1 = 0.0;
    $this.fa_1.re_1 = -1;
    $this.oa_1 = 0;
    $this.pa_1 = 0;
    $this.qa_1 = false;
  }
  function replay($this, past, act) {
    var _iterator__ex2g4s = split(past, charArrayOf([_Char___init__impl__6a9atx(44)])).g();
    while (_iterator__ex2g4s.h()) {
      var a = _iterator__ex2g4s.i();
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(a) > 0) {
        var tmp = charCodeAt(a, 0);
        var tmp0_elvis_lhs = toIntOrNull(substring_0(a, 1));
        if (!act(new Char(tmp), tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs))
          return Unit_instance;
        note($this, a);
      }
    }
  }
  function note($this, a) {
    // Inline function 'kotlin.text.isNotEmpty' call
    var this_0 = $this.ka_1;
    if (charSequenceLength(this_0) > 0) {
      $this.ka_1.f6(_Char___init__impl__6a9atx(44));
    }
    $this.ka_1.e6(a);
    if (!(charCodeAt(a, 0) === _Char___init__impl__6a9atx(97)) && !(charCodeAt(a, 0) === _Char___init__impl__6a9atx(98))) {
      $this.la_1 = $this.la_1 + 1 | 0;
    }
  }
  function keep($this, run) {
    if (!(run == null) || equals($this.ni(), to($this.ia_1, $this.ja_1))) {
      $this.ea_1.mi(run);
    }
  }
  function press($this, p, x, y) {
    if (p.td() || !($this.ma_1 == null))
      return Unit_instance;
    var q = $this.fa_1.xj(x, y, p);
    var b = p.yj(q[0], q[1]);
    $this.pb_1 = x;
    $this.qb_1 = y;
    $this.rb_1 = false;
    $this.wa_1 = -1;
    if (b >= 0) {
      p.ak(b, q[0], q[1]);
      $this.ob_1 = p.bj_1 === b;
    } else if (p.bj_1 >= 0 && q[1] > 0.0) {
      p.zj(q[0], q[1]);
      $this.ob_1 = true;
      $this.rb_1 = true;
    }
  }
  function dropped($this) {
    note($this, 'b');
    $this.mh();
    $this.lh();
  }
  function act($this, i) {
    var p = $this.eb_1;
    var tmp;
    if (p instanceof LotPlay) {
      var tmp_0;
      if ($this.fa_1.se_1) {
        var tmp_1;
        if (p.ph() && p.ck(i)) {
          choosing($this, false);
          $this.ea_1.bk(Tool_LIFT_getInstance(), -1);
          note($this, 'l' + i);
          tmp_1 = Tap_GO_getInstance();
        } else {
          if (!p.ph()) {
            say($this, Note_WAIT_getInstance());
          }
          return Unit_instance;
        }
        tmp_0 = tmp_1;
      } else {
        // Inline function 'kotlin.also' call
        var this_0 = p.sh(i);
        if (this_0.equals(Tap_GO_getInstance())) {
          note($this, 'a' + i);
        }
        tmp_0 = this_0;
      }
      tmp = tmp_0;
    } else {
      return Unit_instance;
    }
    var r = tmp;
    switch (r.s1_1) {
      case 0:
        var tmp_2;
        if ($this.fb_1 > 1) {
          $this.gb_1 = $this.gb_1 + 1 | 0;
          tmp_2 = $this.gb_1 > 2;
        } else {
          tmp_2 = false;
        }

        if (tmp_2)
          $this.fb_1 = 0;
        follow($this);
        $this.mh();
        $this.lh();
        break;
      case 2:
        say($this, Note_FULL_getInstance());
        break;
      case 3:
        var tmp_3 = Note_FROZEN_getInstance();
        var tmp_4 = $this.eb_1;
        say($this, tmp_3, (tmp_4 instanceof LotPlay ? tmp_4 : THROW_CCE()).dk(i));
        break;
      case 4:
        say($this, Note_LOCKED_getInstance());
        break;
      case 5:
        say($this, Note_PAIR_getInstance());
        break;
      default:
        break;
    }
  }
  function follow($this) {
    $this.wa_1 = -1;
    $this.fa_1.re_1 = -1;
    $this.xa_1 = 0.5;
  }
  function say($this, n, v) {
    v = v === VOID ? 0 : v;
    $this.ra_1 = n;
    $this.sa_1 = v;
    $this.ta_1 = $this.ta_1 + 1 | 0;
    $this.lh();
  }
  function choosing($this, on) {
    $this.fa_1.se_1 = on;
  }
  function offer($this, t) {
    $this.ma_1 = t;
    $this.lh();
  }
  function used($this, t, a) {
    $this.ea_1.bk(t, -1);
    note($this, a);
    $this.wa_1 = -1;
    $this.fa_1.re_1 = -1;
    $this.mh();
    $this.lh();
  }
  function rescue($this) {
    var tmp;
    var tmp_0 = $this.eb_1;
    var tmp0_safe_receiver = tmp_0 instanceof LotPlay ? tmp_0 : null;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.ic_1;
    if ((tmp1_safe_receiver == null ? null : tmp1_safe_receiver.ek()) === true) {
      tmp = Tool_CALL_getInstance();
    } else {
      tmp = Tool_LIFT_getInstance();
    }
    return tmp;
  }
  function canSpot($this) {
    var p = $this.eb_1;
    var tmp;
    if (p instanceof LotPlay) {
      tmp = p.zc_1 < 7;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function think($this, found) {
    var tmp = $this.eb_1;
    var tmp0_safe_receiver = tmp instanceof DropPlay ? tmp : null;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      if (!tmp0_safe_receiver.ph())
        return Unit_instance;
      var e = $this.va_1;
      $this.ua_1 = true;
      $this.lh();
      var g = tmp0_safe_receiver.oi_1.nk();
      var d = new SplittableRandom($this.za_1.pk());
      var quick = $this.ab_1 || $this.db_1 > 0.0;
      var tmp_0 = Game$think$lambda(g, d, quick);
      $this.da_1.qk(tmp_0, Game$think$lambda_0(e, $this, tmp0_safe_receiver, quick, found));
      return Unit_instance;
    }
    var tmp_1 = $this.eb_1;
    var tmp1_elvis_lhs = tmp_1 instanceof LotPlay ? tmp_1 : null;
    var tmp_2;
    if (tmp1_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_2 = tmp1_elvis_lhs;
    }
    var p = tmp_2;
    var e_0 = $this.va_1;
    $this.ua_1 = true;
    $this.lh();
    var b = p.ic_1.nk();
    var tmp_3 = Game$think$lambda_1(b);
    $this.da_1.qk(tmp_3, Game$think$lambda_2(e_0, $this, found));
  }
  function tick($this, dt) {
    var tmp0_elvis_lhs = $this.eb_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var p = tmp;
    var inductionVariable = 0;
    var last = p.yk().xk_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!$this.ha_1.equals(Phase_HOME_getInstance())) {
          $this.da_1.nh(p.yk().rk_1[i], p.yk().vk_1[i], p.yk().wk_1[i]);
        }
      }
       while (inductionVariable < last);
    $this.xa_1 = $this.xa_1 - dt;
    if ($this.ha_1.equals(Phase_HOME_getInstance())) {
      if ($this.xa_1 <= 0.0) {
        show($this, p);
      }
      return Unit_instance;
    }
    if (!$this.ha_1.equals(Phase_PLAY_getInstance()))
      return Unit_instance;
    run($this, dt, p);
    if (!$this.ha_1.equals(Phase_PLAY_getInstance()))
      return Unit_instance;
    if (p.td()) {
      $this.ya_1 = $this.ya_1 + dt;
      if ($this.ya_1 > 0.5) {
        win($this);
      }
    } else if (p.ud()) {
      $this.ya_1 = $this.ya_1 + dt;
      if ($this.ya_1 > 0.9 && !$this.fa_1.se_1 && $this.ma_1 == null && !$this.na_1) {
        $this.ha_1 = Phase_STUCK_getInstance();
        $this.da_1.nh(Cue_STUCK_getInstance(), 0, 0.0);
        $this.lh();
      }
    } else
      $this.ya_1 = 0.0;
    if (p instanceof DropPlay) {
      pit($this, p);
      return Unit_instance;
    }
    if ($this.ha_1.equals(Phase_PLAY_getInstance()) && $this.xa_1 <= 0.0 && (p.ph() || $this.bb_1) && !p.td()) {
      if ($this.bb_1) {
        var tmp_0 = $this;
        var tmp_1;
        $this.cb_1 = $this.cb_1 + 1 | 0;
        if (($this.cb_1 % 20 | 0) === 0) {
          tmp_1 = 5.0;
        } else {
          tmp_1 = 0.3;
        }
        tmp_0.xa_1 = tmp_1;
        // Inline function 'kotlin.repeat' call
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 6)
          do {
            var index = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            act($this, $this.za_1.q(p.zk().j()));
          }
           while (inductionVariable_0 < 6);
      } else if ($this.ab_1) {
        $this.xa_1 = 0.45;
        go($this);
      } else if ($this.ja_1 === 1 && $this.fa_1.re_1 < 0 && !$this.ua_1 && !$this.fa_1.se_1) {
        think($this, Game$tick$lambda);
      }
    }
    if ($this.db_1 > 0.0 && $this.ha_1.equals(Phase_PLAY_getInstance()) && $this.xa_1 <= 0.0 && !p.td() && !p.ud() && !$this.ua_1) {
      var tmp_2;
      var tmp_3;
      $this.cb_1 = $this.cb_1 + 1 | 0;
      if (($this.cb_1 % 6 | 0) === 3) {
        tmp_3 = p instanceof LotPlay;
      } else {
        tmp_3 = false;
      }
      if (tmp_3) {
        // Inline function 'kotlin.collections.filter' call
        var tmp0 = get_indices_0(p.lc_1.cc_1);
        // Inline function 'kotlin.collections.filterTo' call
        var destination = ArrayList_init_$Create$();
        var inductionVariable_1 = tmp0.y8_1;
        var last_0 = tmp0.z8_1;
        if (inductionVariable_1 <= last_0)
          do {
            var element = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var it = element;
            if (p.al(it).equals(State_LOT_getInstance()) && p.ic_1.jd_1[it] > 0 && p.ic_1.bl(it) && p.ic_1.cl(it)) {
              destination.f(element);
            }
          }
           while (!(element === last_0));
        tmp_2 = destination;
      } else {
        tmp_2 = emptyList();
      }
      var b = tmp_2;
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!b.p()) {
        act($this, b.o($this.za_1.q(b.j())));
        $this.xa_1 = $this.db_1;
      } else {
        var tmp_4;
        var tmp_5;
        if ($this.wa_1 >= 0) {
          tmp_5 = true;
        } else {
          tmp_5 = !(p instanceof LotPlay);
        }
        if (tmp_5) {
          tmp_4 = true;
        } else {
          tmp_4 = !p.ic_1.dl();
        }
        if (tmp_4) {
          go($this);
          // Inline function 'kotlin.also' call
          $this.xa_1 = $this.wa_1 < 0 && !$this.ua_1 ? $this.db_1 : 0.0;
        }
      }
    }
    var d = progress($this);
    if (!(d === $this.sb_1)) {
      $this.sb_1 = d;
      $this.lh();
    }
  }
  function pit($this, p) {
    if ($this.xa_1 <= 0.0 && p.ph() && !p.td() && !p.ud()) {
      if ($this.bb_1) {
        var tmp0_safe_receiver = PitBots_instance.fl(p.oi_1, $this.za_1);
        if (tmp0_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          var b = tmp0_safe_receiver.s9();
          var x = tmp0_safe_receiver.t9();
          p.el(b, x % 25 | 0);
        }
        $this.xa_1 = 0.1;
      } else if ($this.ab_1 || $this.db_1 > 0.0) {
        if ($this.wa_1 >= 0) {
          p.el($this.wa_1 / 100 | 0, $this.wa_1 % 100 | 0);
          $this.wa_1 = -1;
          var tmp = $this;
          // Inline function 'kotlin.math.max' call
          var b_0 = $this.db_1 * 0.6;
          tmp.xa_1 = Math.max(0.1, b_0);
        } else if (!$this.ua_1) {
          think($this, Game$pit$lambda);
        }
      } else if ($this.ja_1 === 1 && !$this.ua_1 && p.lj_1 < 0 && $this.ka_1.a() < 6) {
        think($this, Game$pit$lambda_0);
      }
    }
    if (p.kj_1) {
      p.kj_1 = false;
      if (!$this.ob_1) {
        dropped($this);
      }
    }
    var d = progress($this);
    if (!(d === $this.sb_1)) {
      $this.sb_1 = d;
      $this.lh();
    }
  }
  function go($this) {
    if ($this.ua_1)
      return Unit_instance;
    var h = $this.wa_1;
    if (h >= 0) {
      act($this, h);
      $this.wa_1 = -1;
      $this.fa_1.re_1 = -1;
    } else {
      think($this, Game$go$lambda);
    }
  }
  function win($this) {
    $this.ha_1 = Phase_WON_getInstance();
    $this.oa_1 = $this.la_1 === 0 ? 3 : $this.la_1 <= 2 ? 2 : 1;
    var h = $this.gl($this.ia_1, $this.ja_1);
    $this.mb_1 = $this.hb_1 && $this.jb_1 > 0 ? coerceIn(numberToInt($this.ib_1 / $this.jb_1 * 10), 0, 10) : 0;
    var tmp = $this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.pa_1 = ((new Int32Array([20, 35, 60]))[h] + imul($this.oa_1, 2) | 0) + $this.mb_1 | 0;
    var _receiver__tnumb7 = $this.ea_1;
    _receiver__tnumb7.il(_receiver__tnumb7.hl() + $this.pa_1 | 0);
    $this.ea_1.jl($this.ia_1, $this.ja_1, $this.oa_1);
    $this.ea_1.mi(null);
    $this.fa_1.re_1 = -1;
    ensureNotNull($this.eb_1).yk().xk_1 = 0;
    $this.fa_1.kl();
    $this.da_1.nh(Cue_WIN_getInstance(), 0, $this.oa_1);
    $this.lh();
  }
  function progress($this) {
    var p = $this.eb_1;
    var tmp;
    if (p instanceof LotPlay) {
      tmp = imul(p.fd_1, 100) / 2880 | 0;
    } else {
      if (p instanceof DropPlay) {
        // Inline function 'kotlin.math.min' call
        var b = imul(p.oi_1.lk_1, 100) / p.oi_1.fk_1.ml_1 | 0;
        tmp = Math.min(100, b);
      } else {
        tmp = 0;
      }
    }
    return tmp;
  }
  function Companion_11() {
    Companion_instance_11 = this;
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.rl_1 = new Int32Array([9, 14, 19, 24, 31]);
  }
  var Companion_instance_11;
  function Companion_getInstance_11() {
    if (Companion_instance_11 == null)
      new Companion_11();
    return Companion_instance_11;
  }
  function Game$tick$ref(p0) {
    return constructCallableReference(function (p0_0) {
      var tmp0 = p0;
      tick(tmp0, p0_0);
      return Unit_instance;
    }, 1, 0, 0, 'tick', [p0]);
  }
  function Game$start$lambda($b, $log) {
    return function (k, v) {
      var tmp0_subject = k.v_1;
      var tmp;
      if (tmp0_subject === _Char___init__impl__6a9atx(97)) {
        tmp = $b.vl(v, $log);
      } else if (tmp0_subject === _Char___init__impl__6a9atx(108)) {
        tmp = $b.ul(v, $log);
      } else if (tmp0_subject === _Char___init__impl__6a9atx(99)) {
        $b.tl(2, $log);
        tmp = true;
      } else if (tmp0_subject === _Char___init__impl__6a9atx(115)) {
        tmp = Bots_instance.sl($b, fromInt(v));
      } else if (tmp0_subject === _Char___init__impl__6a9atx(111)) {
        var _receiver__tnumb7 = $b;
        _receiver__tnumb7.pd_1 = _receiver__tnumb7.pd_1 + 1 | 0;
        tmp = true;
      } else if (tmp0_subject === _Char___init__impl__6a9atx(116)) {
        tmp = true;
      } else {
        tmp = false;
      }
      return tmp;
    };
  }
  function news$new(this$0, $l, k, q) {
    var tmp;
    if (!this$0.ea_1.ac(k, false)) {
      var tmp0 = $l.cc_1;
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.p();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.g();
        while (_iterator__ex2g4s.h()) {
          var element = _iterator__ex2g4s.i();
          if (q(element)) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
        }
        tmp$ret$0 = false;
      }
      tmp = tmp$ret$0;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function Game$news$lambda(it) {
    return it.em_1 >= 0;
  }
  function Game$news$lambda_0(it) {
    return it.fm_1 >= 0;
  }
  function Game$news$lambda_1(it) {
    return it.cm_1 > 0;
  }
  function Game$news$lambda_2(it) {
    return it.dm_1;
  }
  function Game$tool$lambda(this$0) {
    return function () {
      this$0.ea_1.bk(Tool_HINT_getInstance(), -1);
      return Unit_instance;
    };
  }
  function Game$tool$lambda_0(this$0) {
    return function () {
      this$0.ea_1.bk(Tool_HINT_getInstance(), -1);
      return Unit_instance;
    };
  }
  function Game$think$lambda($g, $d, $quick) {
    return function () {
      return PitBots_instance.im($g, $d, $quick ? 8 : 4, 0.0);
    };
  }
  function Game$think$lambda_0($e, this$0, $p, $quick, $found) {
    return function (m) {
      var tmp;
      if ($e === this$0.va_1) {
        this$0.ua_1 = false;
        if (!(m == null) && this$0.ha_1.equals(Phase_PLAY_getInstance()) && this$0.eb_1 === $p && $p.ph()) {
          if ($quick) {
            this$0.wa_1 = imul(m.q9_1, 100) + m.r9_1 | 0;
          } else {
            $p.jm(m.q9_1, m.r9_1);
          }
          $found();
        }
        this$0.lh();
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function Game$think$lambda_1($b) {
    return function () {
      return Bots_instance.km($b);
    };
  }
  function Game$think$lambda_2($e, this$0, $found) {
    return function (h) {
      var tmp;
      if ($e === this$0.va_1) {
        this$0.ua_1 = false;
        if (h >= 0 && this$0.ha_1.equals(Phase_PLAY_getInstance())) {
          this$0.wa_1 = h;
          this$0.fa_1.re_1 = h;
          $found();
        }
        this$0.lh();
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function Game$tick$lambda() {
    return Unit_instance;
  }
  function Game$pit$lambda() {
    return Unit_instance;
  }
  function Game$pit$lambda_0() {
    return Unit_instance;
  }
  function Game$go$lambda() {
    return Unit_instance;
  }
  function Game(vault, file, mesh, gpu, host) {
    Companion_getInstance_11();
    this.ca_1 = file;
    this.da_1 = host;
    this.ea_1 = new Save(vault);
    var tmp = this;
    tmp.fa_1 = new Scene(gpu, mesh, Game$tick$ref(this));
    this.lm();
    this.ga_1 = HashMap_init_$Create$();
    this.ha_1 = Phase_HOME_getInstance();
    this.ia_1 = Mode_LOT_getInstance();
    this.ja_1 = 1;
    this.ka_1 = StringBuilder_init_$Create$_0();
    this.la_1 = 0;
    this.ma_1 = null;
    this.na_1 = false;
    this.oa_1 = 0;
    this.pa_1 = 0;
    this.qa_1 = false;
    this.ra_1 = Note_NONE_getInstance();
    this.sa_1 = 0;
    this.ta_1 = 0;
    this.ua_1 = false;
    this.va_1 = 0;
    this.wa_1 = -1;
    this.xa_1 = 0.0;
    this.ya_1 = 0.0;
    this.za_1 = new SplittableRandom(new Long(77, 0));
    this.ab_1 = false;
    this.bb_1 = false;
    this.cb_1 = 0;
    this.db_1 = 0.0;
    this.eb_1 = null;
    this.fb_1 = 0;
    this.gb_1 = 0;
    this.hb_1 = false;
    this.ib_1 = 0.0;
    this.jb_1 = 0;
    this.kb_1 = false;
    this.lb_1 = 0;
    this.mb_1 = 0;
    this.nb_1 = -1;
    this.ob_1 = false;
    this.pb_1 = 0.0;
    this.qb_1 = 0.0;
    this.rb_1 = false;
    this.sb_1 = -1;
  }
  protoOf(Game).lm = function () {
    this.fa_1.le_1 = this.ea_1.mm();
    this.fa_1.om(this.ea_1.nm());
    this.fa_1.qm(this.ea_1.pm());
    this.fa_1.ie_1 = this.ea_1.ac('shapes', false);
  };
  protoOf(Game).yb = function (m) {
    return m.wb_1 ? lot(this, m).j() : 300;
  };
  protoOf(Game).gl = function (m, n) {
    return m.wb_1 ? lot(this, m).o(index(this, m, n)).fc_1 : Companion_instance_21.wh(n).ql_1;
  };
  protoOf(Game).rm = function (m, n) {
    return !m.wb_1 ? null : Companion_getInstance_15().um(lot(this, m).o(index(this, m, n)).ec_1).q9_1;
  };
  protoOf(Game).vm = function () {
    if (!this.ea_1.ac('clock', true)) {
      this.hb_1 = false;
      if (this.kb_1) {
        this.kb_1 = false;
        this.ha_1 = Phase_PLAY_getInstance();
        this.ya_1 = 0.0;
      }
    } else {
      var tmp;
      if (this.ha_1.equals(Phase_PLAY_getInstance())) {
        // Inline function 'kotlin.text.isEmpty' call
        var this_0 = this.ka_1;
        tmp = charSequenceLength(this_0) === 0;
      } else {
        tmp = false;
      }
      if (tmp) {
        wind(this, null);
      }
    }
    this.lh();
  };
  protoOf(Game).wm = function () {
    return 50 + imul(25, this.lb_1) | 0;
  };
  protoOf(Game).xm = function () {
    if (!this.kb_1)
      return Unit_instance;
    this.kb_1 = false;
    this.lb_1 = this.lb_1 + 1 | 0;
    this.ib_1 = 60;
    note(this, 't0');
    this.ha_1 = Phase_PLAY_getInstance();
    this.ya_1 = 0.0;
    this.mh();
    this.lh();
  };
  protoOf(Game).ym = function () {
    var c = this.wm();
    if (!this.kb_1 || this.ea_1.hl() < c)
      return false;
    var _receiver__tnumb7 = this.ea_1;
    _receiver__tnumb7.il(_receiver__tnumb7.hl() - c | 0);
    this.xm();
    return true;
  };
  protoOf(Game).oh = function (m) {
    this.mh();
    this.va_1 = this.va_1 + 1 | 0;
    this.ha_1 = Phase_HOME_getInstance();
    this.ia_1 = m;
    this.ea_1.zm(m);
    clear(this);
    this.xa_1 = 1.2;
    var l = lot(this, m.wb_1 ? m : Mode_LOT_getInstance());
    var g = l.o(Companion_getInstance_11().rl_1[this.za_1.q(Companion_getInstance_11().rl_1.length)] % l.j() | 0);
    var p = new LotPlay(g, Board_init_$Create$(new Lanes(g)));
    this.eb_1 = p;
    this.fa_1.ki(p);
    this.lh();
  };
  protoOf(Game).an = function (m, $super) {
    m = m === VOID ? this.ea_1.bn() : m;
    var tmp;
    if ($super === VOID) {
      this.oh(m);
      tmp = Unit_instance;
    } else {
      tmp = $super.oh.call(this, m);
    }
    return tmp;
  };
  protoOf(Game).cn = function () {
    var tmp0_elvis_lhs = this.ea_1.dn();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var r = tmp;
    var f = split(r, charArrayOf([_Char___init__impl__6a9atx(58)]));
    var tmp0 = get_entries();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (element.r1_1 === f.o(0)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    var tmp1_elvis_lhs = tmp$ret$0;
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return false;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var m = tmp_0;
    var tmp2_safe_receiver = getOrNull_0(f, 1);
    var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : toIntOrNull(tmp2_safe_receiver);
    var tmp_1;
    if (tmp3_elvis_lhs == null) {
      return false;
    } else {
      tmp_1 = tmp3_elvis_lhs;
    }
    var tmp_2 = tmp_1;
    // Inline function 'kotlin.collections.getOrElse' call
    var tmp_3;
    if (0 <= 2 ? 2 < f.j() : false) {
      tmp_3 = f.o(2);
    } else {
      tmp_3 = '';
    }
    var tmp_4 = tmp_3;
    var tmp4_safe_receiver = getOrNull_0(f, 3);
    var tmp_5;
    if (tmp4_safe_receiver == null) {
      tmp_5 = null;
    } else {
      // Inline function 'kotlin.text.toFloatOrNull' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp_5 = toDoubleOrNull(tmp4_safe_receiver);
    }
    this.en(m, tmp_2, tmp_4, tmp_5);
    return true;
  };
  protoOf(Game).ni = function () {
    var tmp0_safe_receiver = this.ea_1.dn();
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : split(tmp0_safe_receiver, charArrayOf([_Char___init__impl__6a9atx(58)]));
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp0 = get_entries();
      var tmp$ret$2;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s = tmp0.g();
        while (_iterator__ex2g4s.h()) {
          var element = _iterator__ex2g4s.i();
          if (element.r1_1 === tmp1_safe_receiver.o(0)) {
            tmp$ret$2 = element;
            break $l$block;
          }
        }
        tmp$ret$2 = null;
      }
      var tmp0_safe_receiver_0 = tmp$ret$2;
      var tmp_0;
      if (tmp0_safe_receiver_0 == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.let' call
        var tmp0_safe_receiver_1 = getOrNull_0(tmp1_safe_receiver, 1);
        var tmp1_safe_receiver_0 = tmp0_safe_receiver_1 == null ? null : toIntOrNull(tmp0_safe_receiver_1);
        var tmp_1;
        if (tmp1_safe_receiver_0 == null) {
          tmp_1 = null;
        } else {
          // Inline function 'kotlin.let' call
          tmp_1 = to(tmp0_safe_receiver_0, tmp1_safe_receiver_0);
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(Game).en = function (m, n, past, rest) {
    this.va_1 = this.va_1 + 1 | 0;
    clear(this);
    this.ia_1 = m;
    this.ja_1 = n;
    this.ea_1.zm(m);
    this.ha_1 = Phase_PLAY_getInstance();
    this.ka_1 = StringBuilder_init_$Create$_0();
    this.la_1 = 0;
    if (!m.wb_1) {
      pour(this, n, past);
      return Unit_instance;
    }
    var l = lot(this, m).o(index(this, m, n));
    var b = Board_init_$Create$(new Lanes(l));
    var log = new SandLog();
    replay(this, past, Game$start$lambda(b, log));
    this.eb_1 = new LotPlay(l, b, log);
    wind(this, rest);
    this.gb_1 = 0;
    this.fb_1 = n === 1 ? 1 : news(this, l);
    this.xa_1 = 0.7;
    this.fa_1.ki(ensureNotNull(this.eb_1));
    this.lh();
  };
  protoOf(Game).fn = function (m, n, past, rest, $super) {
    past = past === VOID ? '' : past;
    rest = rest === VOID ? null : rest;
    var tmp;
    if ($super === VOID) {
      this.en(m, n, past, rest);
      tmp = Unit_instance;
    } else {
      tmp = $super.en.call(this, m, n, past, rest);
    }
    return tmp;
  };
  protoOf(Game).gn = function () {
    return this.fn(this.ia_1, this.ja_1);
  };
  protoOf(Game).mh = function () {
    var tmp = this.eb_1;
    var d = tmp instanceof DropPlay ? tmp : null;
    if (!(d == null)) {
      if (this.ha_1.equals(Phase_PLAY_getInstance()) || this.ha_1.equals(Phase_STUCK_getInstance())) {
        var tmp_0;
        var tmp_1;
        // Inline function 'kotlin.text.isEmpty' call
        var this_0 = this.ka_1;
        if (charSequenceLength(this_0) === 0) {
          tmp_1 = true;
        } else {
          tmp_1 = d.td();
        }
        if (tmp_1) {
          tmp_0 = null;
        } else {
          tmp_0 = this.ia_1.r1_1 + ':' + this.ja_1 + ':' + this.la_1 + '/' + d.hn();
        }
        keep(this, tmp_0);
      }
      return Unit_instance;
    }
    if (this.ha_1.equals(Phase_PLAY_getInstance()) || this.ha_1.equals(Phase_STUCK_getInstance())) {
      var tmp_2;
      // Inline function 'kotlin.text.isEmpty' call
      var this_1 = this.ka_1;
      if (charSequenceLength(this_1) === 0) {
        tmp_2 = null;
      } else {
        tmp_2 = this.ia_1.r1_1 + ':' + this.ja_1 + ':' + this.ka_1.toString() + (this.hb_1 ? ':' + seconds(this) : '');
      }
      keep(this, tmp_2);
    }
  };
  protoOf(Game).in = function (x, y) {
    if (!this.ha_1.equals(Phase_PLAY_getInstance()))
      return Unit_instance;
    var tmp = this.eb_1;
    var tmp0_safe_receiver = tmp instanceof DropPlay ? tmp : null;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      press(this, tmp0_safe_receiver, x, y);
      return Unit_instance;
    }
    var g = this.fa_1.jn(x, y, 0.9);
    var f = this.fa_1.jn(x, y, 0.0);
    var p = this.eb_1;
    if (p instanceof LotPlay) {
      var s = p.kn(f[0], f[1]);
      if (s > p.zc_1 && !this.fa_1.se_1) {
        this.na_1 = true;
        this.lh();
        return Unit_instance;
      }
      var i = p.ln(g[0], g[1]);
      if (i >= 0) {
        act(this, i);
      }
    }
  };
  protoOf(Game).mn = function (x, y) {
    var tmp = this.eb_1;
    var tmp0_elvis_lhs = tmp instanceof DropPlay ? tmp : null;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    var p = tmp_0;
    if (!this.ob_1)
      return Unit_instance;
    // Inline function 'kotlin.math.abs' call
    var x_0 = x - this.pb_1;
    var tmp_1 = Math.abs(x_0);
    // Inline function 'kotlin.math.abs' call
    var x_1 = y - this.qb_1;
    if (tmp_1 + Math.abs(x_1) > this.fa_1.nn() * 1.2)
      this.rb_1 = true;
    if (this.rb_1) {
      var q = this.fa_1.xj(x, y, p);
      p.zj(q[0], q[1]);
    }
  };
  protoOf(Game).on = function (x, y) {
    var tmp = this.eb_1;
    var tmp0_elvis_lhs = tmp instanceof DropPlay ? tmp : null;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    var p = tmp_0;
    if (!this.ob_1)
      return Unit_instance;
    this.ob_1 = false;
    if (!this.rb_1) {
      p.zj(64 / 2.0, 80);
      return Unit_instance;
    }
    this.mn(x, y);
    if (p.pn()) {
      dropped(this);
    }
  };
  protoOf(Game).qn = function () {
    var tmp = this.eb_1;
    var tmp0_elvis_lhs = tmp instanceof DropPlay ? tmp : null;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    var p = tmp_0;
    if (this.ob_1) {
      this.ob_1 = false;
      p.rn();
    }
  };
  protoOf(Game).sn = function () {
    var tmp;
    var tmp_0 = this.eb_1;
    if (tmp_0 instanceof DropPlay) {
      tmp = this.ha_1.equals(Phase_PLAY_getInstance());
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Game).tn = function (x, y) {
    if (!this.ha_1.equals(Phase_PLAY_getInstance()))
      return false;
    var tmp = this.eb_1;
    var tmp0_safe_receiver = tmp instanceof DropPlay ? tmp : null;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      var q = this.fa_1.xj(x, y, tmp0_safe_receiver);
      return tmp0_safe_receiver.bj_1 >= 0 || tmp0_safe_receiver.yj(q[0], q[1]) >= 0;
    }
    var g = this.fa_1.jn(x, y, 0.9);
    var f = this.fa_1.jn(x, y, 0.0);
    var p = this.eb_1;
    var tmp_0;
    if (p instanceof LotPlay) {
      tmp_0 = p.ln(g[0], g[1]) >= 0 || (!this.fa_1.se_1 && p.kn(f[0], f[1]) > p.zc_1);
    } else {
      tmp_0 = false;
    }
    return tmp_0;
  };
  protoOf(Game).un = function () {
    this.ma_1 = null;
    this.na_1 = false;
    this.lh();
  };
  protoOf(Game).vn = function (t) {
    if (!this.ha_1.equals(Phase_PLAY_getInstance()) && !this.ha_1.equals(Phase_STUCK_getInstance()) || this.kb_1)
      return Unit_instance;
    if (this.fa_1.se_1) {
      choosing(this, false);
      this.lh();
      if (t.equals(Tool_LIFT_getInstance()))
        return Unit_instance;
    }
    if (this.ea_1.wn(t) <= 0) {
      offer(this, t);
      return Unit_instance;
    }
    if (this.ha_1.equals(Phase_STUCK_getInstance())) {
      this.ha_1 = Phase_PLAY_getInstance();
      this.ya_1 = 0.0;
    }
    var tmp = this.eb_1;
    var tmp0_safe_receiver = tmp instanceof DropPlay ? tmp : null;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      switch (t.s1_1) {
        case 3:
          if (!this.ua_1 && tmp0_safe_receiver.lj_1 < 0)
            if (!tmp0_safe_receiver.ph()) {
              if (!this.ob_1) {
                tmp0_safe_receiver.rn();
              }
              say(this, Note_WAIT_getInstance());
            } else {
              think(this, Game$tool$lambda(this));
            }

          break;
        case 0:
          if (tmp0_safe_receiver.xn()) {
            used(this, t, 'l');
          } else {
            say(this, Note_WAIT_getInstance());
          }

          break;
        case 1:
          if (tmp0_safe_receiver.yn()) {
            used(this, t, 'c');
          } else {
            say(this, Note_WAIT_getInstance());
          }

          break;
        case 2:
          if (tmp0_safe_receiver.zn()) {
            used(this, t, 's');
          } else {
            say(this, Note_WAIT_getInstance());
          }

          break;
        default:
          noWhenBranchMatchedException();
          break;
      }
      return Unit_instance;
    }
    switch (t.s1_1) {
      case 3:
        if (!this.ua_1 && this.fa_1.re_1 < 0) {
          think(this, Game$tool$lambda_0(this));
        }

        break;
      case 0:
        var tmp_0 = this.eb_1;
        var tmp2_elvis_lhs = tmp_0 instanceof LotPlay ? tmp_0 : null;
        var tmp_1;
        if (tmp2_elvis_lhs == null) {
          return Unit_instance;
        } else {
          tmp_1 = tmp2_elvis_lhs;
        }

        var p = tmp_1;
        if (p.ic_1.ek()) {
          say(this, Note_WAIT_getInstance());
          return Unit_instance;
        }

        choosing(this, true);
        say(this, Note_PICK_getInstance());
        break;
      case 1:
        var tmp_2 = this.eb_1;
        var tmp3_elvis_lhs = tmp_2 instanceof LotPlay ? tmp_2 : null;
        var tmp_3;
        if (tmp3_elvis_lhs == null) {
          return Unit_instance;
        } else {
          tmp_3 = tmp3_elvis_lhs;
        }

        var p_0 = tmp_3;
        if (p_0.ph() && p_0.ao()) {
          used(this, t, 'c');
        } else {
          say(this, Note_WAIT_getInstance());
        }

        break;
      case 2:
        var tmp_4 = this.eb_1;
        var tmp4_elvis_lhs = tmp_4 instanceof LotPlay ? tmp_4 : null;
        var tmp_5;
        if (tmp4_elvis_lhs == null) {
          return Unit_instance;
        } else {
          tmp_5 = tmp4_elvis_lhs;
        }

        var p_1 = tmp_5;
        var seed = 1 + this.za_1.q(1000000) | 0;
        if (p_1.ph() && p_1.bo(fromInt(seed))) {
          used(this, t, 's' + seed);
        } else {
          say(this, Note_WAIT_getInstance());
        }

        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
  };
  protoOf(Game).co = function () {
    var tmp = this.eb_1;
    var tmp0_safe_receiver = tmp instanceof LotPlay ? tmp : null;
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_0 = tmp0_safe_receiver.zc_1 - tmp0_safe_receiver.lc_1.do() | 0;
    }
    var tmp1_elvis_lhs = tmp_0;
    return 50 + imul(25, tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  };
  protoOf(Game).eo = function () {
    this.na_1 = false;
    var tmp = this.eb_1;
    var p = tmp instanceof LotPlay ? tmp : null;
    if (!(p == null) && p.go()) {
      this.fa_1.fo();
      note(this, 'o');
      if (this.ha_1.equals(Phase_STUCK_getInstance())) {
        this.ha_1 = Phase_PLAY_getInstance();
        this.ya_1 = 0.0;
      }
      this.mh();
    }
    this.lh();
  };
  protoOf(Game).ho = function () {
    var c = this.co();
    if (this.ea_1.hl() < c || !canSpot(this))
      return false;
    var _receiver__tnumb7 = this.ea_1;
    _receiver__tnumb7.il(_receiver__tnumb7.hl() - c | 0);
    this.eo();
    return true;
  };
  protoOf(Game).io = function (t) {
    if (this.ea_1.hl() < t.lo_1)
      return false;
    var _receiver__tnumb7 = this.ea_1;
    _receiver__tnumb7.il(_receiver__tnumb7.hl() - t.lo_1 | 0);
    this.no(t);
    return true;
  };
  protoOf(Game).no = function (t) {
    this.ea_1.bk(t, 1);
    this.ma_1 = null;
    this.lh();
    this.vn(t);
  };
  protoOf(Game).oo = function () {
    if (!this.qa_1 && this.ha_1.equals(Phase_WON_getInstance())) {
      this.qa_1 = true;
      var _receiver__tnumb7 = this.ea_1;
      _receiver__tnumb7.il(_receiver__tnumb7.hl() + this.pa_1 | 0);
      this.lh();
    }
  };
  protoOf(Game).po = function (n) {
    var _receiver__tnumb7 = this.ea_1;
    _receiver__tnumb7.il(_receiver__tnumb7.hl() + n | 0);
    this.lh();
  };
  protoOf(Game).lh = function () {
    var tmp = this.ha_1;
    var tmp_0 = this.ia_1;
    var tmp_1 = this.ja_1;
    var tmp_2 = this.ha_1.equals(Phase_HOME_getInstance()) ? 0 : this.gl(this.ia_1, this.ja_1);
    var tmp_3 = this.ea_1.hl();
    // Inline function 'kotlin.collections.map' call
    var this_0 = get_tools(this.ia_1);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$2 = to(item, this.ea_1.wn(item));
      destination.f(tmp$ret$2);
    }
    return this.da_1.qo(new Hud(tmp, tmp_0, tmp_1, tmp_2, tmp_3, destination, progress(this), 100, this.fa_1.se_1, this.ua_1, this.ma_1, this.na_1, this.co(), canSpot(this), this.oa_1, this.pa_1, this.qa_1, this.ra_1, this.sa_1, this.ta_1, this.ha_1.equals(Phase_PLAY_getInstance()) ? this.fb_1 : 0, this.hb_1 && !this.ha_1.equals(Phase_HOME_getInstance()) ? seconds(this) : -1, this.kb_1, this.wm(), this.mb_1, rescue(this)));
  };
  function Hud(phase, mode, number, hard, coins, tools, done, total, choosing, thinking, offer, offerSpot, spotPrice, canSpot, stars, reward, doubled, note, noteValue, noteId, coach, clock, late, timePrice, bonus, rescue) {
    phase = phase === VOID ? Phase_HOME_getInstance() : phase;
    mode = mode === VOID ? Mode_LOT_getInstance() : mode;
    number = number === VOID ? 1 : number;
    hard = hard === VOID ? 0 : hard;
    coins = coins === VOID ? 0 : coins;
    tools = tools === VOID ? emptyList() : tools;
    done = done === VOID ? 0 : done;
    total = total === VOID ? 1 : total;
    choosing = choosing === VOID ? false : choosing;
    thinking = thinking === VOID ? false : thinking;
    offer = offer === VOID ? null : offer;
    offerSpot = offerSpot === VOID ? false : offerSpot;
    spotPrice = spotPrice === VOID ? 0 : spotPrice;
    canSpot = canSpot === VOID ? false : canSpot;
    stars = stars === VOID ? 0 : stars;
    reward = reward === VOID ? 0 : reward;
    doubled = doubled === VOID ? false : doubled;
    note = note === VOID ? Note_NONE_getInstance() : note;
    noteValue = noteValue === VOID ? 0 : noteValue;
    noteId = noteId === VOID ? 0 : noteId;
    coach = coach === VOID ? 0 : coach;
    clock = clock === VOID ? -1 : clock;
    late = late === VOID ? false : late;
    timePrice = timePrice === VOID ? 0 : timePrice;
    bonus = bonus === VOID ? 0 : bonus;
    rescue = rescue === VOID ? Tool_LIFT_getInstance() : rescue;
    this.ro_1 = phase;
    this.so_1 = mode;
    this.to_1 = number;
    this.uo_1 = hard;
    this.vo_1 = coins;
    this.wo_1 = tools;
    this.xo_1 = done;
    this.yo_1 = total;
    this.zo_1 = choosing;
    this.ap_1 = thinking;
    this.bp_1 = offer;
    this.cp_1 = offerSpot;
    this.dp_1 = spotPrice;
    this.ep_1 = canSpot;
    this.fp_1 = stars;
    this.gp_1 = reward;
    this.hp_1 = doubled;
    this.ip_1 = note;
    this.jp_1 = noteValue;
    this.kp_1 = noteId;
    this.lp_1 = coach;
    this.mp_1 = clock;
    this.np_1 = late;
    this.op_1 = timePrice;
    this.pp_1 = bonus;
    this.qp_1 = rescue;
  }
  protoOf(Hud).toString = function () {
    return 'Hud(phase=' + this.ro_1.toString() + ', mode=' + this.so_1.toString() + ', number=' + this.to_1 + ', hard=' + this.uo_1 + ', coins=' + this.vo_1 + ', tools=' + toString_1(this.wo_1) + ', done=' + this.xo_1 + ', total=' + this.yo_1 + ', choosing=' + this.zo_1 + ', thinking=' + this.ap_1 + ', offer=' + toString_0(this.bp_1) + ', offerSpot=' + this.cp_1 + ', spotPrice=' + this.dp_1 + ', canSpot=' + this.ep_1 + ', stars=' + this.fp_1 + ', reward=' + this.gp_1 + ', doubled=' + this.hp_1 + ', note=' + this.ip_1.toString() + ', noteValue=' + this.jp_1 + ', noteId=' + this.kp_1 + ', coach=' + this.lp_1 + ', clock=' + this.mp_1 + ', late=' + this.np_1 + ', timePrice=' + this.op_1 + ', bonus=' + this.pp_1 + ', rescue=' + this.qp_1.toString() + ')';
  };
  protoOf(Hud).hashCode = function () {
    var result = this.ro_1.hashCode();
    result = imul(result, 31) + this.so_1.hashCode() | 0;
    result = imul(result, 31) + this.to_1 | 0;
    result = imul(result, 31) + this.uo_1 | 0;
    result = imul(result, 31) + this.vo_1 | 0;
    result = imul(result, 31) + hashCode_0(this.wo_1) | 0;
    result = imul(result, 31) + this.xo_1 | 0;
    result = imul(result, 31) + this.yo_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.zo_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.ap_1) | 0;
    result = imul(result, 31) + (this.bp_1 == null ? 0 : this.bp_1.hashCode()) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.cp_1) | 0;
    result = imul(result, 31) + this.dp_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.ep_1) | 0;
    result = imul(result, 31) + this.fp_1 | 0;
    result = imul(result, 31) + this.gp_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.hp_1) | 0;
    result = imul(result, 31) + this.ip_1.hashCode() | 0;
    result = imul(result, 31) + this.jp_1 | 0;
    result = imul(result, 31) + this.kp_1 | 0;
    result = imul(result, 31) + this.lp_1 | 0;
    result = imul(result, 31) + this.mp_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.np_1) | 0;
    result = imul(result, 31) + this.op_1 | 0;
    result = imul(result, 31) + this.pp_1 | 0;
    result = imul(result, 31) + this.qp_1.hashCode() | 0;
    return result;
  };
  protoOf(Hud).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Hud))
      return false;
    if (!this.ro_1.equals(other.ro_1))
      return false;
    if (!this.so_1.equals(other.so_1))
      return false;
    if (!(this.to_1 === other.to_1))
      return false;
    if (!(this.uo_1 === other.uo_1))
      return false;
    if (!(this.vo_1 === other.vo_1))
      return false;
    if (!equals(this.wo_1, other.wo_1))
      return false;
    if (!(this.xo_1 === other.xo_1))
      return false;
    if (!(this.yo_1 === other.yo_1))
      return false;
    if (!(this.zo_1 === other.zo_1))
      return false;
    if (!(this.ap_1 === other.ap_1))
      return false;
    if (!equals(this.bp_1, other.bp_1))
      return false;
    if (!(this.cp_1 === other.cp_1))
      return false;
    if (!(this.dp_1 === other.dp_1))
      return false;
    if (!(this.ep_1 === other.ep_1))
      return false;
    if (!(this.fp_1 === other.fp_1))
      return false;
    if (!(this.gp_1 === other.gp_1))
      return false;
    if (!(this.hp_1 === other.hp_1))
      return false;
    if (!this.ip_1.equals(other.ip_1))
      return false;
    if (!(this.jp_1 === other.jp_1))
      return false;
    if (!(this.kp_1 === other.kp_1))
      return false;
    if (!(this.lp_1 === other.lp_1))
      return false;
    if (!(this.mp_1 === other.mp_1))
      return false;
    if (!(this.np_1 === other.np_1))
      return false;
    if (!(this.op_1 === other.op_1))
      return false;
    if (!(this.pp_1 === other.pp_1))
      return false;
    if (!this.qp_1.equals(other.qp_1))
      return false;
    return true;
  };
  var static_init_called_0;
  function static_init_0() {
    if (static_init_called_0)
      return Unit_instance;
    static_init_called_0 = true;
    Phase_HOME_instance = new Phase('HOME', 0);
    Phase_PLAY_instance = new Phase('PLAY', 1);
    Phase_WON_instance = new Phase('WON', 2);
    Phase_STUCK_instance = new Phase('STUCK', 3);
  }
  var Phase_HOME_instance;
  var Phase_PLAY_instance;
  var Phase_WON_instance;
  var Phase_STUCK_instance;
  function Phase(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var static_init_called_1;
  function static_init_1() {
    if (static_init_called_1)
      return Unit_instance;
    static_init_called_1 = true;
    Note_NONE_instance = new Note('NONE', 0);
    Note_FULL_instance = new Note('FULL', 1);
    Note_FROZEN_instance = new Note('FROZEN', 2);
    Note_LOCKED_instance = new Note('LOCKED', 3);
    Note_PAIR_instance = new Note('PAIR', 4);
    Note_PICK_instance = new Note('PICK', 5);
    Note_WAIT_instance = new Note('WAIT', 6);
  }
  var Note_NONE_instance;
  var Note_FULL_instance;
  var Note_FROZEN_instance;
  var Note_LOCKED_instance;
  var Note_PAIR_instance;
  var Note_PICK_instance;
  var Note_WAIT_instance;
  function Note(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function timeFor(vehicles) {
    return imul(((20 + imul(vehicles, 6) | 0) + 9 | 0) / 10 | 0, 10);
  }
  function Phase_HOME_getInstance() {
    static_init_0();
    return Phase_HOME_instance;
  }
  function Phase_PLAY_getInstance() {
    static_init_0();
    return Phase_PLAY_instance;
  }
  function Phase_WON_getInstance() {
    static_init_0();
    return Phase_WON_instance;
  }
  function Phase_STUCK_getInstance() {
    static_init_0();
    return Phase_STUCK_instance;
  }
  function Note_NONE_getInstance() {
    static_init_1();
    return Note_NONE_instance;
  }
  function Note_FULL_getInstance() {
    static_init_1();
    return Note_FULL_instance;
  }
  function Note_FROZEN_getInstance() {
    static_init_1();
    return Note_FROZEN_instance;
  }
  function Note_LOCKED_getInstance() {
    static_init_1();
    return Note_LOCKED_instance;
  }
  function Note_PAIR_getInstance() {
    static_init_1();
    return Note_PAIR_instance;
  }
  function Note_PICK_getInstance() {
    static_init_1();
    return Note_PICK_instance;
  }
  function Note_WAIT_getInstance() {
    static_init_1();
    return Note_WAIT_instance;
  }
  function Companion_12() {
    this.rp_1 = 0.5;
  }
  var Companion_instance_12;
  function Companion_getInstance_12() {
    return Companion_instance_12;
  }
  function Steady(span, wait) {
    span = span === VOID ? 2.0 : span;
    wait = wait === VOID ? 60.0 : wait;
    this.sp_1 = span;
    this.tp_1 = wait;
    this.up_1 = 0;
    this.vp_1 = 0.0;
    this.wp_1 = 0;
    this.xp_1 = 0;
    this.yp_1 = 0;
    this.zp_1 = 0.0;
    this.aq_1 = 0;
    this.bq_1 = 0;
    this.cq_1 = false;
    this.dq_1 = 0.0;
  }
  protoOf(Steady).eq = function (dt, expected, pace, heat) {
    if (dt <= 0.0 || dt > 0.5 || expected <= 0.0)
      return false;
    if (this.dq_1 > 0.0) {
      this.dq_1 = this.dq_1 - dt;
      return false;
    }
    this.vp_1 = this.vp_1 + dt;
    this.wp_1 = this.wp_1 + 1 | 0;
    if (dt > 1.4 * expected) {
      this.xp_1 = this.xp_1 + 1 | 0;
    }
    if (this.vp_1 < this.sp_1)
      return false;
    var share = this.xp_1 / this.wp_1;
    var t = this.vp_1;
    this.vp_1 = 0.0;
    this.wp_1 = 0;
    this.xp_1 = 0;
    if (share > (pace === 0 ? 0.1 : 0.3)) {
      this.zp_1 = 0.0;
      this.yp_1 = this.yp_1 + 1 | 0;
      var enough = this.cq_1 ? 1 : 2;
      if (this.yp_1 < enough)
        return false;
      this.yp_1 = 0;
      var next = pace === 0 ? 60 : 30;
      if (pace === 30 || next === this.up_1)
        return false;
      this.up_1 = next;
      this.aq_1 = this.aq_1 + 1 | 0;
      this.bq_1 = heat;
      this.cq_1 = false;
      this.dq_1 = 0.5;
      return true;
    }
    this.yp_1 = 0;
    if (share > 0.02) {
      this.zp_1 = 0.0;
      return false;
    }
    this.zp_1 = this.zp_1 + t;
    if (this.cq_1 && this.zp_1 >= 30.0)
      this.cq_1 = false;
    if (this.up_1 === 0 || this.aq_1 >= 3 || this.zp_1 < this.tp_1 * this.aq_1 || (this.bq_1 > 0 && heat >= this.bq_1))
      return false;
    this.up_1 = this.up_1 === 30 ? 60 : 0;
    this.zp_1 = 0.0;
    this.cq_1 = true;
    this.dq_1 = 0.5;
    return true;
  };
  protoOf(Steady).fq = function (dt, expected, pace, heat, $super) {
    heat = heat === VOID ? 0 : heat;
    return $super === VOID ? this.eq(dt, expected, pace, heat) : $super.eq.call(this, dt, expected, pace, heat);
  };
  function Pace() {
    this.gq_1 = 0.82;
  }
  protoOf(Pace).hq = function (since, wanted) {
    return wanted <= 0 || compare(since, numberToLong(0.82 * 1.0E9 / wanted)) >= 0;
  };
  protoOf(Pace).iq = function (hz, wanted) {
    if (wanted <= 0 || hz <= 0.0)
      return 1;
    var x = 0.82 * hz / wanted;
    var n = numberToInt(x);
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = x - n > 1.0E-4 ? n + 1 | 0 : n;
    return Math.max(1, b);
  };
  var Pace_instance;
  function Pace_getInstance() {
    return Pace_instance;
  }
  function get_GIFTS() {
    _init_properties_Save_kt__3e3icd();
    return GIFTS;
  }
  var GIFTS;
  function get_FEST() {
    _init_properties_Save_kt__3e3icd();
    return FEST;
  }
  var FEST;
  function Gift(coins, tool, count) {
    tool = tool === VOID ? null : tool;
    count = count === VOID ? 0 : count;
    this.jq_1 = coins;
    this.kq_1 = tool;
    this.lq_1 = count;
  }
  var static_init_called_2;
  function static_init_2() {
    if (static_init_called_2)
      return Unit_instance;
    static_init_called_2 = true;
    Tool_LIFT_instance = new Tool('LIFT', 0, 100, 1);
    Tool_CALL_instance = new Tool('CALL', 1, 80, 1);
    Tool_SHUFFLE_instance = new Tool('SHUFFLE', 2, 60, 2);
    Tool_HINT_instance = new Tool('HINT', 3, 30, 3);
  }
  var Tool_LIFT_instance;
  var Tool_CALL_instance;
  var Tool_SHUFFLE_instance;
  var Tool_HINT_instance;
  function valueOf(value) {
    static_init_2();
    switch (value) {
      case 'LIFT':
        return Tool_LIFT_getInstance();
      case 'CALL':
        return Tool_CALL_getInstance();
      case 'SHUFFLE':
        return Tool_SHUFFLE_getInstance();
      case 'HINT':
        return Tool_HINT_getInstance();
      default:
        THROW_IAE('No enum constant com.thanhdesign.sandbusbeach.core.Tool.' + value);
        break;
    }
  }
  function Tool(name, ordinal, price, gift) {
    Enum.call(this, name, ordinal);
    this.lo_1 = price;
    this.mo_1 = gift;
  }
  function int($this, k, d) {
    var tmp0_safe_receiver = $this.zb_1.mq(k);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : toIntOrNull(tmp0_safe_receiver);
    return tmp1_elvis_lhs == null ? d : tmp1_elvis_lhs;
  }
  function put($this, k, x) {
    return $this.zb_1.nq(k, x.toString());
  }
  function hand($this, g, times) {
    times = times === VOID ? 1 : times;
    $this.il($this.hl() + imul(g.jq_1, times) | 0);
    var tmp0_safe_receiver = g.kq_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      $this.bk(tmp0_safe_receiver, imul(g.lq_1, times));
    }
  }
  function missed($this, today) {
    // Inline function 'kotlin.let' call
    var it = int($this, 'str_day', -99);
    return it > (today + 1 | 0) ? 0 : coerceAtLeast((today - it | 0) - 1 | 0, 0);
  }
  function Save(v) {
    this.zb_1 = v;
  }
  protoOf(Save).il = function (x) {
    return put(this, 'coins', coerceIn(x, 0, 9999999));
  };
  protoOf(Save).hl = function () {
    return int(this, 'coins', 100);
  };
  protoOf(Save).wn = function (t) {
    return int(this, 'tool_' + t.r1_1, t.mo_1);
  };
  protoOf(Save).bk = function (t, n) {
    return put(this, 'tool_' + t.r1_1, coerceIn(this.wn(t) + n | 0, 0, 999));
  };
  protoOf(Save).oq = function (m) {
    return int(this, 'open_' + m.r1_1, 1);
  };
  protoOf(Save).pq = function (m, n) {
    var tmp0_safe_receiver = this.zb_1.mq('stars_' + m.r1_1);
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : getOrNull_1(tmp0_safe_receiver, n - 1 | 0);
    var tmp;
    var tmp_0 = tmp1_safe_receiver;
    if ((tmp_0 == null ? null : new Char(tmp_0)) == null) {
      tmp = null;
    } else {
      tmp = digitToIntOrNull(tmp1_safe_receiver);
    }
    var tmp2_elvis_lhs = tmp;
    return tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs;
  };
  protoOf(Save).qq = function (m) {
    var tmp0_safe_receiver = this.zb_1.mq('stars_' + m.r1_1);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.text.sumOf' call
      var sum = 0;
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(tmp0_safe_receiver)) {
        var element = charSequenceGet(tmp0_safe_receiver, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        var tmp_0 = sum;
        var tmp0_elvis_lhs = digitToIntOrNull(element);
        sum = tmp_0 + (tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs) | 0;
      }
      tmp = sum;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  };
  protoOf(Save).jl = function (m, n, stars) {
    if (n > this.oq(m)) {
      var _unary__edvuaz = this.rq();
      this.sq(_unary__edvuaz + 1 | 0);
      return Unit_instance;
    }
    var tmp0_elvis_lhs = this.zb_1.mq('stars_' + m.r1_1);
    var s = new StringBuilder(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs);
    while (s.a() < n) {
      s.f6(_Char___init__impl__6a9atx(48));
    }
    var tmp1_elvis_lhs = digitToIntOrNull(s.b(n - 1 | 0));
    if (stars > (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs)) {
      var t = s.toString();
      this.zb_1.nq('stars_' + m.r1_1, substring(t, 0, n - 1 | 0) + stars + substring_0(t, n));
    } else {
      this.zb_1.nq('stars_' + m.r1_1, s.toString());
    }
    if (n >= this.oq(m)) {
      put(this, 'open_' + m.r1_1, n + 1 | 0);
    }
    var _unary__edvuaz_0 = this.rq();
    this.sq(_unary__edvuaz_0 + 1 | 0);
  };
  protoOf(Save).sq = function (x) {
    return put(this, 'wins', x);
  };
  protoOf(Save).rq = function () {
    return int(this, 'wins', 0);
  };
  protoOf(Save).zm = function (m) {
    return this.zb_1.nq('last', m.r1_1);
  };
  protoOf(Save).bn = function () {
    var tmp0 = get_entries();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (element.r1_1 === this.zb_1.mq('last')) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$0;
    return tmp0_elvis_lhs == null ? Mode_LOT_getInstance() : tmp0_elvis_lhs;
  };
  protoOf(Save).mi = function (s) {
    return this.zb_1.nq('run', s);
  };
  protoOf(Save).dn = function () {
    return this.zb_1.mq('run');
  };
  protoOf(Save).tq = function (x) {
    return put(this, 'fleet', x);
  };
  protoOf(Save).mm = function () {
    return coerceIn(int(this, 'fleet', 0), 0, 5);
  };
  protoOf(Save).om = function (x) {
    return put(this, 'scenery', x);
  };
  protoOf(Save).nm = function () {
    return coerceIn(int(this, 'scenery', -1), -1, 3);
  };
  protoOf(Save).qm = function (x) {
    return put(this, 'hour', x);
  };
  protoOf(Save).pm = function () {
    return coerceIn(int(this, 'hour', -1), -1, 3);
  };
  protoOf(Save).ac = function (k, d) {
    var tmp0_safe_receiver = this.zb_1.mq('is_' + k);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = tmp0_safe_receiver === '1';
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? d : tmp1_elvis_lhs;
  };
  protoOf(Save).li = function (k, d, x) {
    return this.zb_1.nq('is_' + k, x ? '1' : '0');
  };
  protoOf(Save).uq = function () {
    return (int(this, 'gift_n', 0) % 7 | 0) + 1 | 0;
  };
  protoOf(Save).vq = function () {
    return int(this, 'gift_n', 0);
  };
  protoOf(Save).wq = function (today) {
    // Inline function 'kotlin.let' call
    var it = int(this, 'gift_day', -9);
    return it < today || it > (today + 1 | 0);
  };
  protoOf(Save).xq = function (today, times) {
    var n = this.uq();
    put(this, 'gift_day', today);
    put(this, 'gift_n', n);
    // Inline function 'kotlin.also' call
    var this_0 = get_GIFTS().o(n - 1 | 0);
    hand(this, this_0, times);
    return this_0;
  };
  protoOf(Save).yq = function (key) {
    return key > 0 && !(int(this, 'fest', 0) === key);
  };
  protoOf(Save).zq = function (key, times) {
    put(this, 'fest', key);
    // Inline function 'kotlin.also' call
    var this_0 = get_FEST();
    hand(this, this_0, times);
    return this_0;
  };
  protoOf(Save).ar = function () {
    return int(this, 'str_tickets', 1);
  };
  protoOf(Save).br = function () {
    return int(this, 'str_best', 0);
  };
  protoOf(Save).cr = function (today) {
    var tmp;
    if (int(this, 'str_n', 0) > 0) {
      // Inline function 'kotlin.let' call
      var it = int(this, 'str_day', -99);
      tmp = it === today || it === (today + 1 | 0);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Save).dr = function (today) {
    var n = int(this, 'str_n', 0);
    return n > 0 && missed(this, today) <= this.ar() ? n : 0;
  };
  protoOf(Save).er = function (today) {
    if (int(this, 'str_lost_day', -99) === today)
      return int(this, 'str_lost', 0);
    var n = int(this, 'str_n', 0);
    return n >= 2 && this.dr(today) === 0 && missed(this, today) <= (this.ar() + 2 | 0) ? n : 0;
  };
  protoOf(Save).fr = function (today) {
    if (this.cr(today))
      return null;
    var before = this.dr(today);
    var used = before > 0 ? missed(this, today) : 0;
    var lost = before === 0 ? this.er(today) : 0;
    if (lost > 0) {
      put(this, 'str_lost', lost);
      put(this, 'str_lost_day', today);
    }
    var n = before + 1 | 0;
    var t = this.ar() - used | 0;
    var won = (n % 7 | 0) === 0 && t < 2;
    if (won) {
      t = t + 1 | 0;
    }
    put(this, 'str_n', n);
    put(this, 'str_day', today);
    put(this, 'str_tickets', t);
    if (n > this.br()) {
      put(this, 'str_best', n);
    }
    var prize = milestone(n);
    if (!(prize == null)) {
      hand(this, prize);
    }
    return new StreakDay(n, used, won, prize);
  };
  protoOf(Save).gr = function (today) {
    var n = this.er(today);
    if (n === 0)
      return null;
    var done = this.cr(today);
    put(this, 'str_n', n);
    put(this, 'str_day', today - 1 | 0);
    put(this, 'str_lost', 0);
    put(this, 'str_lost_day', -99);
    return done ? this.fr(today) : null;
  };
  var static_init_called_3;
  function static_init_3() {
    if (static_init_called_3)
      return Unit_instance;
    static_init_called_3 = true;
    Mode_LOT_instance = new Mode('LOT', 0, 'lot');
    Mode_LOOP_instance = new Mode('LOOP', 1, 'loop');
    Mode_DROP_instance = new Mode('DROP', 2, 'drop', false);
  }
  var Mode_LOT_instance;
  var Mode_LOOP_instance;
  var Mode_DROP_instance;
  function values() {
    static_init_3();
    return [Mode_LOT_getInstance(), Mode_LOOP_getInstance(), Mode_DROP_getInstance()];
  }
  function valueOf_0(value) {
    static_init_3();
    switch (value) {
      case 'LOT':
        return Mode_LOT_getInstance();
      case 'LOOP':
        return Mode_LOOP_getInstance();
      case 'DROP':
        return Mode_DROP_getInstance();
      default:
        THROW_IAE('No enum constant com.thanhdesign.sandbusbeach.core.Mode.' + value);
        break;
    }
  }
  function get_entries() {
    static_init_3();
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  var $ENTRIES;
  function Mode(name, ordinal, file, packed) {
    packed = packed === VOID ? true : packed;
    Enum.call(this, name, ordinal);
    this.vb_1 = file;
    this.wb_1 = packed;
  }
  function StreakDay(days, used, ticket, prize) {
    this.hr_1 = days;
    this.ir_1 = used;
    this.jr_1 = ticket;
    this.kr_1 = prize;
  }
  function nextMilestone(n) {
    _init_properties_Save_kt__3e3icd();
    var k = n + 1 | 0;
    while (milestone(k) == null) {
      k = k + 1 | 0;
    }
    return k;
  }
  function milestone(n) {
    _init_properties_Save_kt__3e3icd();
    return n === 3 ? new Gift(50, Tool_HINT_getInstance(), 2) : n === 7 ? new Gift(100, Tool_LIFT_getInstance(), 1) : n === 14 ? new Gift(150, Tool_CALL_getInstance(), 2) : n === 30 ? new Gift(300, Tool_LIFT_getInstance(), 3) : n > 30 && (n % 30 | 0) === 0 ? new Gift(300, Tool_LIFT_getInstance(), 2) : null;
  }
  function get_tools(_this__u8e3s4) {
    _init_properties_Save_kt__3e3icd();
    var tmp;
    switch (_this__u8e3s4.s1_1) {
      case 0:
      case 1:
      case 2:
        tmp = listOf_0([Tool_LIFT_getInstance(), Tool_CALL_getInstance(), Tool_SHUFFLE_getInstance(), Tool_HINT_getInstance()]);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function Tool_LIFT_getInstance() {
    static_init_2();
    return Tool_LIFT_instance;
  }
  function Tool_CALL_getInstance() {
    static_init_2();
    return Tool_CALL_instance;
  }
  function Tool_SHUFFLE_getInstance() {
    static_init_2();
    return Tool_SHUFFLE_instance;
  }
  function Tool_HINT_getInstance() {
    static_init_2();
    return Tool_HINT_instance;
  }
  function Mode_LOT_getInstance() {
    static_init_3();
    return Mode_LOT_instance;
  }
  function Mode_LOOP_getInstance() {
    static_init_3();
    return Mode_LOOP_instance;
  }
  function Mode_DROP_getInstance() {
    static_init_3();
    return Mode_DROP_instance;
  }
  var properties_initialized_Save_kt_xyscdd;
  function _init_properties_Save_kt__3e3icd() {
    if (!properties_initialized_Save_kt_xyscdd) {
      properties_initialized_Save_kt_xyscdd = true;
      GIFTS = listOf_0([new Gift(30), new Gift(20, Tool_HINT_getInstance(), 1), new Gift(50), new Gift(30, Tool_SHUFFLE_getInstance(), 1), new Gift(70), new Gift(40, Tool_CALL_getInstance(), 1), new Gift(120, Tool_LIFT_getInstance(), 1)]);
      FEST = new Gift(100, Tool_LIFT_getInstance(), 1);
    }
  }
  function Day(year, month, day, south, plain) {
    south = south === VOID ? false : south;
    plain = plain === VOID ? false : plain;
    this.lr_1 = year;
    this.mr_1 = month;
    this.nr_1 = day;
    this.or_1 = south;
    this.pr_1 = plain;
  }
  protoOf(Day).qr = function () {
    // Inline function 'kotlin.let' call
    var it = ((this.mr_1 + 9 | 0) / 3 | 0) % 4 | 0;
    return this.or_1 ? (it + 2 | 0) % 4 | 0 : it;
  };
  protoOf(Day).rr = function () {
    if (this.mr_1 === 12 && this.nr_1 > 26 || (this.mr_1 === 1 && this.nr_1 <= 3))
      return 1;
    if (this.pr_1)
      return -1;
    var tmp;
    if (this.mr_1 === 12) {
      var containsArg = this.nr_1;
      tmp = 10 <= containsArg ? containsArg <= 26 : false;
    } else {
      tmp = false;
    }
    if (tmp)
      return 0;
    var tmp_0 = number(Almanac_getInstance(), this.mr_1, this.nr_1);
    // Inline function 'kotlin.let' call
    var it = Almanac_getInstance().tr(this.lr_1);
    var away = tmp_0 - number(Almanac_getInstance(), it / 100 | 0, it % 100 | 0) | 0;
    return (-9 <= away ? away <= 1 : false) ? 2 : -1;
  };
  function number($this, month, day) {
    switch (month) {
      case 3:
        return day;
      case 4:
        return 31 + day | 0;
      case 5:
        return 61 + day | 0;
      default:
        return -999;
    }
  }
  function Almanac() {
    Almanac_instance = this;
    this.sr_1 = setOf_0(['Africa/Johannesburg', 'Africa/Maputo', 'Africa/Harare', 'Africa/Lusaka', 'Africa/Luanda', 'Africa/Windhoek', 'Africa/Gaborone', 'Africa/Lubumbashi', 'Africa/Blantyre', 'Africa/Maseru', 'Africa/Mbabane', 'Indian/Antananarivo', 'Indian/Mauritius', 'Indian/Reunion', 'America/Sao_Paulo', 'America/Bahia', 'America/Recife', 'America/Fortaleza', 'America/Belem', 'America/Maceio', 'America/Araguaina', 'America/Campo_Grande', 'America/Cuiaba', 'America/Porto_Velho', 'America/Manaus', 'America/Rio_Branco', 'America/Lima', 'America/La_Paz', 'America/Montevideo', 'America/Buenos_Aires', 'America/Punta_Arenas', 'Australia/Brisbane', 'Australia/Lindeman', 'Australia/Perth', 'Australia/Darwin', 'Australia/Eucla', 'Asia/Jakarta', 'Asia/Makassar', 'Asia/Ujung_Pandang', 'Asia/Jayapura', 'Asia/Dili', 'Pacific/Port_Moresby', 'Pacific/Fiji', 'Pacific/Noumea', 'Pacific/Efate', 'Pacific/Apia', 'Pacific/Tongatapu', 'Pacific/Guadalcanal', 'Pacific/Tahiti']);
  }
  protoOf(Almanac).ur = function (d) {
    // Inline function 'kotlin.let' call
    var it = d.rr();
    return it < 0 ? 0 : imul(d.mr_1 === 12 && it === 1 ? d.lr_1 + 1 | 0 : d.lr_1, 10) + it | 0;
  };
  protoOf(Almanac).tr = function (y) {
    var a = y % 19 | 0;
    var b = y / 100 | 0;
    var c = y % 100 | 0;
    var h = ((((imul(19, a) + b | 0) - (b / 4 | 0) | 0) - (((b - ((b + 8 | 0) / 25 | 0) | 0) + 1 | 0) / 3 | 0) | 0) + 15 | 0) % 30 | 0;
    var l = ((((32 + imul(2, b % 4 | 0) | 0) + imul(2, c / 4 | 0) | 0) - h | 0) - (c % 4 | 0) | 0) % 7 | 0;
    var m = ((a + imul(11, h) | 0) + imul(22, l) | 0) / 451 | 0;
    var n = ((h + l | 0) - imul(7, m) | 0) + 114 | 0;
    return (imul(n / 31 | 0, 100) + (n % 31 | 0) | 0) + 1 | 0;
  };
  protoOf(Almanac).vr = function (zone, january, july) {
    return zone === 'Europe/Dublin' ? false : !(january === july) ? january > july && !startsWith(zone, 'Africa/Casa') && !startsWith(zone, 'Africa/El_') : this.sr_1.h1(zone) || startsWith(zone, 'America/Argentina/');
  };
  var Almanac_instance;
  function Almanac_getInstance() {
    if (Almanac_instance == null)
      new Almanac();
    return Almanac_instance;
  }
  function get_BINS() {
    _init_properties_Bins_kt__hlfuvo();
    return BINS;
  }
  var BINS;
  var properties_initialized_Bins_kt_17l8qa;
  function _init_properties_Bins_kt__hlfuvo() {
    if (!properties_initialized_Bins_kt_17l8qa) {
      properties_initialized_Bins_kt_17l8qa = true;
      // Inline function 'kotlin.floatArrayOf' call
      var tmp = new Float32Array([1.078, 0.4, 0.51, -0.361, 1.007]);
      // Inline function 'kotlin.floatArrayOf' call
      var tmp_0 = new Float32Array([1.078, 0.4, 0.51, -0.606, 1.311]);
      // Inline function 'kotlin.floatArrayOf' call
      var tmp_1 = new Float32Array([1.078, 0.4, 0.51, -0.943, 1.672]);
      // Inline function 'kotlin.floatArrayOf' call
      var tmp_2 = new Float32Array([0.676, 0.74, 0.5, 0.193, 1.051]);
      // Inline function 'kotlin.floatArrayOf' call
      var tmp_3 = new Float32Array([0.676, 0.74, 0.5, 0.028, 1.362]);
      // Inline function 'kotlin.floatArrayOf' call
      var tmp_4 = new Float32Array([0.676, 0.74, 0.5, -0.263, 1.742]);
      // Inline function 'kotlin.floatArrayOf' call
      var tmp_5 = new Float32Array([0.583, 0.674, 0.376, 0.095, 1.132]);
      // Inline function 'kotlin.floatArrayOf' call
      var tmp_6 = new Float32Array([0.583, 0.674, 0.376, -0.033, 1.473]);
      // Inline function 'kotlin.floatArrayOf' call
      var tmp_7 = new Float32Array([0.583, 0.674, 0.376, -0.327, 1.863]);
      // Inline function 'kotlin.floatArrayOf' call
      var tmp_8 = new Float32Array([0.333, 0.62, 0.392, 0.332, 1.153]);
      // Inline function 'kotlin.floatArrayOf' call
      var tmp_9 = new Float32Array([0.333, 0.62, 0.392, 0.002, 0.631, 0.392, 0.892, 1.521]);
      // Inline function 'kotlin.floatArrayOf' call
      var tmp_10 = new Float32Array([0.333, 0.62, 0.392, -0.322, 0.259, 0.392, 0.511, 1.093, 0.392, 1.344, 1.926]);
      // Inline function 'kotlin.floatArrayOf' call
      var tmp_11 = new Float32Array([0.488, 0.52, 0.414, 0.17, 1.093]);
      // Inline function 'kotlin.floatArrayOf' call
      var tmp_12 = new Float32Array([0.488, 0.52, 0.414, -0.007, 1.413]);
      // Inline function 'kotlin.floatArrayOf' call
      var tmp_13 = new Float32Array([0.488, 0.52, 0.414, -0.3, 1.798]);
      // Inline function 'kotlin.floatArrayOf' call
      var tmp_14 = new Float32Array([0.604, 0.6, 0.447, 0.285, 1.158]);
      // Inline function 'kotlin.floatArrayOf' call
      var tmp_15 = new Float32Array([0.604, 0.6, 0.447, 0.156, 1.463]);
      // Inline function 'kotlin.floatArrayOf' call
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      BINS = [tmp, tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, tmp_6, tmp_7, tmp_8, tmp_9, tmp_10, tmp_11, tmp_12, tmp_13, tmp_14, tmp_15, new Float32Array([0.604, 0.6, 0.447, -0.139, 1.846])];
    }
  }
  function Air(season, fest, light, night) {
    this.wr_1 = season;
    this.xr_1 = fest;
    this.yr_1 = light;
    this.zr_1 = night;
  }
  function Daylight() {
    Daylight_instance = this;
    this.as_1 = 40;
    this.bs_1 = 24;
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    var tmp_0 = new Int32Array([310, 400, 1000, 1105]);
    // Inline function 'kotlin.intArrayOf' call
    var tmp_1 = new Int32Array([280, 370, 1035, 1150]);
    // Inline function 'kotlin.intArrayOf' call
    var tmp_2 = new Int32Array([320, 410, 990, 1090]);
    // Inline function 'kotlin.intArrayOf' call
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.cs_1 = [tmp_0, tmp_1, tmp_2, new Int32Array([350, 440, 955, 1055])];
    var tmp_3 = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp_3.ds_1 = new Int32Array([0, 1, 2, 3]);
  }
  protoOf(Daylight).es = function (minute, season, fest) {
    var on = this.cs_1[season];
    // Inline function 'kotlin.mod' call
    var r = minute % 1440 | 0;
    var m = r + (1440 & ((r ^ 1440) & (r | (-r | 0))) >> 31) | 0;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfLast' call
      var inductionVariable = on.length - 1 | 0;
      if (0 <= inductionVariable)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + -1 | 0;
          if (on[index] <= m) {
            tmp$ret$1 = index;
            break $l$block;
          }
        }
         while (0 <= inductionVariable);
      tmp$ret$1 = -1;
    }
    var i = tmp$ret$1;
    var since = i < 0 ? (m + 1440 | 0) - last(on) | 0 : m - on[i] | 0;
    if (i < 0)
      i = on.length - 1 | 0;
    var part = coerceAtMost(imul(since, 24) / 40 | 0, 24) / 24;
    return part >= 1.0 ? new Sky(this.ds_1[i], this.ds_1[i], 0.0, season, fest) : new Sky(this.ds_1[((i + this.ds_1.length | 0) - 1 | 0) % this.ds_1.length | 0], this.ds_1[i], part, season, fest);
  };
  protoOf(Daylight).fs = function (d, minute, scenery, hour) {
    var y = scenery >= 0 ? scenery : d.qr();
    return hour >= 0 ? new Sky(hour, hour, 0.0, y, d.rr()) : this.es(minute, y, d.rr());
  };
  protoOf(Daylight).gs = function (d, minute, scenery, hour) {
    // Inline function 'kotlin.let' call
    var it = this.fs(d, minute, scenery, hour);
    return new Air(it.ks_1, it.ls_1, it.ms_1.os_1, it.ns_1);
  };
  protoOf(Daylight).vs = function (season, fest) {
    return plus(listOf_0(['art/ground' + season + '.webp', 'art/side' + season + '.webp', season === 3 ? 'art/sea1.webp' : 'art/sea0.webp', 'art/open.webp', 'art/bays.webp']), fest >= 0 ? listOf('art/fest' + fest + '.webp') : emptyList());
  };
  protoOf(Daylight).ws = function (season, fest, $super) {
    fest = fest === VOID ? -1 : fest;
    return $super === VOID ? this.vs(season, fest) : $super.vs.call(this, season, fest);
  };
  var Daylight_instance;
  function Daylight_getInstance() {
    if (Daylight_instance == null)
      new Daylight();
    return Daylight_instance;
  }
  function Sky(from, to, part, season, fest) {
    season = season === VOID ? 1 : season;
    fest = fest === VOID ? -1 : fest;
    this.hs_1 = from;
    this.is_1 = to;
    this.js_1 = part;
    this.ks_1 = season;
    this.ls_1 = fest;
    this.ms_1 = this.hs_1 === this.is_1 || this.js_1 <= 0.0 ? get_LOOKS()[this.hs_1] : this.js_1 >= 1.0 ? get_LOOKS()[this.is_1] : mix(get_LOOKS()[this.hs_1], get_LOOKS()[this.is_1], this.js_1);
    this.ns_1 = coerceIn_0((this.hs_1 === 3 ? 1 - this.js_1 : 0.0) + (this.is_1 === 3 ? this.js_1 : 0.0), 0.0, 1.0);
  }
  protoOf(Sky).xs = function (o) {
    return this.hs_1 === o.hs_1 && this.is_1 === o.is_1 && this.js_1 === o.js_1 && this.ks_1 === o.ks_1 && this.ls_1 === o.ls_1;
  };
  protoOf(Sky).ys = function () {
    return Daylight_getInstance().vs(this.ks_1, this.ls_1);
  };
  function mix(a, b, t) {
    return new Look(mix_0(a.os_1, b.os_1, t), mix_0(a.ps_1, b.ps_1, t), mix_0(a.qs_1, b.qs_1, t), mix_0(a.rs_1, b.rs_1, t), mix_0(a.ss_1, b.ss_1, t), mix_0(a.ts_1, b.ts_1, t), mix_0(a.us_1, b.us_1, t));
  }
  function mix_0(a, b, t) {
    return mix$c(a, b, t, 16) << 16 | mix$c(a, b, t, 8) << 8 | mix$c(a, b, t, 0);
  }
  function mix$c($a, $b, $t, s) {
    var x = $a >> s & 255;
    var y = $b >> s & 255;
    return numberToInt(x + (y - x | 0) * $t + 0.5);
  }
  function Pool(x, z, r, rgb) {
    this.zs_1 = x;
    this.at_1 = z;
    this.bt_1 = r;
    this.ct_1 = rgb;
  }
  function u($this, x) {
    return (x + 14.0) / (2 * 14.0);
  }
  function v($this, z) {
    return (z - -7.5) / 42.0;
  }
  function piece($this, b, x0, z0, x1, z1, u0, v0, u1, v1, l, r, t, d) {
    l = l === VOID ? 1.0 : l;
    r = r === VOID ? 1.0 : r;
    t = t === VOID ? 1.0 : t;
    d = d === VOID ? 1.0 : d;
    if (x1 - x0 > 0.001 && z1 - z0 > 0.001) {
      b.it((x0 + x1) / 2, 0.0, (z0 + z1) / 2, (x1 - x0) / 2, 0.0, (z0 - z1) / 2, u0, v1, u1, v0, l, r, d, t);
    }
  }
  function lot$row($b, ws, xs, i, z0, z1, s0, s1, t, d) {
    t = t === VOID ? 1.0 : t;
    d = d === VOID ? 1.0 : d;
    return piece(Floor_getInstance(), $b, ws[i], z0, ws[i + 1 | 0], z1, u(Floor_getInstance(), xs[i]), v(Floor_getInstance(), s0), u(Floor_getInstance(), xs[i + 1 | 0]), v(Floor_getInstance(), s1), i === 0 ? 0.0 : 1.0, i === 6 ? 0.0 : 1.0, t, d);
  }
  function lot$turned($b, ws, xs, i, z0, z1, s0, s1, t) {
    t = t === VOID ? 1.0 : t;
    if (i > 4) {
      piece(Floor_getInstance(), $b, ws[i], z0, ws[i + 1 | 0], z1, u(Floor_getInstance(), -xs[i]), v(Floor_getInstance(), s0), u(Floor_getInstance(), -xs[i + 1 | 0]), v(Floor_getInstance(), s1), 1.0, i === 6 ? 0.0 : 1.0, t);
      return Unit_instance;
    }
    var x = ws[4];
    var p = xs[4];
    if (t === 1.0) {
      piece(Floor_getInstance(), $b, x, z0, x + 0.9, z1, u(Floor_getInstance(), p), v(Floor_getInstance(), s0), u(Floor_getInstance(), p + 0.9), v(Floor_getInstance(), s1));
    }
    piece(Floor_getInstance(), $b, x, z0, x + 0.9, z1, u(Floor_getInstance(), -p), v(Floor_getInstance(), s0), u(Floor_getInstance(), -p - 0.9), v(Floor_getInstance(), s1), 0.0, 1.0, t);
    piece(Floor_getInstance(), $b, x + 0.9, z0, ws[5], z1, u(Floor_getInstance(), -p - 0.9), v(Floor_getInstance(), s0), u(Floor_getInstance(), -xs[5]), v(Floor_getInstance(), s1), 1.0, 1.0, t);
  }
  function lot$part(back, i, $b, ws, xs, z0, z1, s0, s1) {
    var tmp;
    if (back) {
      lot$turned($b, ws, xs, i, z0, z1, s0, s1);
      tmp = Unit_instance;
    } else {
      lot$row($b, ws, xs, i, z0, z1, s0, s1);
      tmp = Unit_instance;
    }
    return tmp;
  }
  function beach$down($b, m, o, z, z0, z1, t) {
    return piece(Floor_getInstance(), $b, -m, z0, m, z1, -o, v(Floor_getInstance(), 4.0 + z0 - z), o, v(Floor_getInstance(), 4.0 + z1 - z), VOID, VOID, t);
  }
  function lagoon$low(vs, h, $more, j) {
    return (1 - vs[j]) * 2 * h + ($more > 0.0 && j >= 2 ? $more : 0.0);
  }
  function Floor() {
    Floor_instance = this;
    this.jt_1 = 14.0;
    this.kt_1 = 42.0;
    this.lt_1 = 1.4;
    this.mt_1 = 1.8;
    this.nt_1 = 2.9;
    this.ot_1 = 2.6;
    this.pt_1 = -0.25;
    this.qt_1 = 0.75;
    this.rt_1 = 0.9;
    this.st_1 = 22.36;
    this.tt_1 = 2.954;
    var tmp = this;
    // Inline function 'kotlin.floatArrayOf' call
    tmp.ut_1 = new Float32Array([-11.9, -9.35, 9.55, 12.05]);
    var tmp_0 = this;
    // Inline function 'kotlin.floatArrayOf' call
    tmp_0.vt_1 = new Float32Array([4.3, 2.9, 2.9, 3.7]);
    this.wt_1 = 0.35616004;
    this.xt_1 = 30.0;
  }
  protoOf(Floor).yt = function (b, side, low, wide) {
    var a = 10.6;
    var e = 26.6;
    var fade = 1.1;
    // Inline function 'kotlin.floatArrayOf' call
    var xs = new Float32Array([-14.0, -14.0 + fade, -a - 1.8, -a + 1.4, a - 1.4, a + 1.8, 14.0 - fade, 14.0]);
    // Inline function 'kotlin.floatArrayOf' call
    var ws = new Float32Array([-side - (14.0 - a), -side - (14.0 - a) + fade, -side - 1.8, -side + 1.4, side - 1.4, side + 1.8, side + 14.0 - a - fade, side + 14.0 - a]);
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = (e - low) / 2.954;
    var gone = roundToInt(this_0) * 2.954;
    var rest = e - low - gone;
    var last = e + 7.9;
    var inductionVariable = 0;
    if (inductionVariable <= 6)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var back = wide && i > 3;
        if (back) {
          lot$row(b, ws, xs, i, -7.5, 0.75, -7.5, 0.75);
          lot$turned(b, ws, xs, i, -0.25, 0.75, -0.25, 0.75, 0.0);
          lot$turned(b, ws, xs, i, 0.75, 2.9, 0.75, 2.9);
        } else {
          lot$row(b, ws, xs, i, -7.5, 2.9, -7.5, 2.9);
        }
        if ((2 <= i ? i <= 4 : false) && gone > 0.0) {
          var cut = 22.36 - gone - rest;
          lot$part(back, i, b, ws, xs, 2.9, cut, 2.9, 22.36 - gone);
          lot$part(back, i, b, ws, xs, cut, low - 2.6, 22.36, e - 2.6);
        } else {
          lot$part(back, i, b, ws, xs, 2.9, low - 2.6, 2.9, e - 2.6);
        }
        lot$row(b, ws, xs, i, low - 2.6, low + 1.8, e - 2.6, e + 1.8);
        lot$row(b, ws, xs, i, low + 1.8, low + 7.9 - 2 * fade, e + 1.8, last - 2 * fade);
        lot$row(b, ws, xs, i, low + 7.9 - 2 * fade, low + 7.9, last - 2 * fade, last, 1.0, 0.0);
      }
       while (inductionVariable <= 6);
  };
  protoOf(Floor).zt = function (b, side, low, wide, deep) {
    var near = side + 14.0 - 10.6;
    var under = low + 7.9;
    // Inline function 'kotlin.floatArrayOf' call
    var zs = new Float32Array([-7.5, 2.9, low - 2.6, under - 1.2]);
    // Inline function 'kotlin.floatArrayOf' call
    var from = new Float32Array([-7.5, 2.9, 26.6 - 2.6, 26.6 + 6.7]);
    var inductionVariable = 0;
    if (inductionVariable <= 5)
      do {
        var q = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (wide > near - 1.2) {
          var x = near - 1.2;
          var u0 = (x - near) / (2 * 14.0);
          var u1 = (wide - near) / (2 * 14.0);
          var left = (q % 2 | 0) === 0;
          var r = q / 2 | 0;
          piece(this, b, left ? -wide : x, zs[r], left ? -x : wide, zs[r + 1 | 0], left ? u1 : u0, v(this, from[r]), left ? u0 : u1, v(this, from[r + 1 | 0]));
        }
      }
       while (inductionVariable <= 5);
    // Inline function 'kotlin.math.max' call
    var m = Math.max(wide, near);
    var z = under - 2.4;
    var o = m / (2 * 14.0);
    if (deep > z + 1.2) {
      beach$down(b, m, o, z, z, z + 1.2, 0.0);
      var tmp = z + 1.2;
      // Inline function 'kotlin.math.min' call
      var b_0 = z + 29.0;
      var tmp$ret$3 = Math.min(deep, b_0);
      beach$down(b, m, o, z, tmp, tmp$ret$3, 1.0);
    }
  };
  protoOf(Floor).au = function (season, side, low, wide) {
    // Inline function 'kotlin.collections.map' call
    var this_0 = season === 3 ? listOf_0([wide ? to(13.1, 16.3) : to(13.06, 8.9), to(-13.1, 16.3)]) : emptyList();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var x = item.s9();
      var z = item.t9();
      var tmp$ret$2 = new Pool(x > 0 ? x + side - 10.6 : x - side + 10.6, z < 2.9 ? z : z > 26.6 - 2.6 ? z + low - 26.6 : 2.9 + (z - 2.9) * (low - 2.6 - 2.9) / (26.6 - 2.6 - 2.9), 3.4, 16767370);
      destination.f(tmp$ret$2);
    }
    return destination;
  };
  protoOf(Floor).bu = function (b, open) {
    var w = 1.98 / 2 - 0.035;
    var z0 = -7.2;
    var z1 = -2.95 + 0.06;
    var inductionVariable = 0;
    if (inductionVariable <= 7)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var x = Yard_instance.ku(i);
        var k = i === 0 ? 0 : i <= open ? 1 : 2;
        piece(this, b, x - w, z0, x + w, z1, (imul(k, 192) + 2 | 0) / 576.0, 5 / 440.0, (imul(k, 192) + 190 | 0) / 576.0, 435 / 440.0);
      }
       while (inductionVariable <= 7);
  };
  protoOf(Floor).lu = function (b) {
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var h = this.vt_1[i] / 2;
        piece(this, b, this.ut_1[i] - h, -3.05 - 2 * h, this.ut_1[i] + h, -3.05, i / 4.0 + 0.002, 0.004, (i + 1 | 0) / 4.0 - 0.002, 0.996);
      }
       while (inductionVariable <= 3);
  };
  protoOf(Floor).mu = function (b, p, more) {
    var k = p.nu() / 0.35616004;
    var h = 14.0 * k;
    var f = 0.06;
    // Inline function 'kotlin.floatArrayOf' call
    var us = new Float32Array([0.0, f, 1 - f, 1.0]);
    var tmp;
    if (more > 0.0) {
      // Inline function 'kotlin.floatArrayOf' call
      tmp = new Float32Array([1.0, 0.8, 0.6, 0.1, 0.0]);
    } else {
      // Inline function 'kotlin.floatArrayOf' call
      tmp = new Float32Array([1.0, 0.1, 0.0]);
    }
    var vs = tmp;
    var end = vs.length - 2 | 0;
    var inductionVariable = 0;
    if (inductionVariable <= 2)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= end)
          do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var x0 = -h + us[i] * 2 * h;
            var x1 = -h + us[i + 1 | 0] * 2 * h;
            var a = lagoon$low(vs, h, more, j);
            var c = lagoon$low(vs, h, more, j + 1 | 0);
            var m = (a + c) / 2;
            var s = (c - a) / 2;
            b.it((x0 + x1) / 2, m * p.ou(), -7.5 - m * p.pu(), (x1 - x0) / 2, s * p.ou(), -s * p.pu(), us[i], vs[j], us[i + 1 | 0], vs[j + 1 | 0], i === 0 ? 0.0 : 1.0, i === 2 ? 0.0 : 1.0, 1.0, j === end ? 0.0 : 1.0);
          }
           while (!(j === end));
      }
       while (inductionVariable <= 2);
  };
  protoOf(Floor).qu = function (b, p, more, $super) {
    more = more === VOID ? 0.0 : more;
    var tmp;
    if ($super === VOID) {
      this.mu(b, p, more);
      tmp = Unit_instance;
    } else {
      tmp = $super.mu.call(this, b, p, more);
    }
    return tmp;
  };
  protoOf(Floor).ru = function (b, p, wide, tall) {
    var hh = tall / 2;
    var k = wide / (tall * 16 / 9.0 / 2) / 2;
    b.it(0.0, hh * p.ou(), -7.5 - hh * p.pu(), wide, hh * p.ou(), -hh * p.pu(), 0.5 - k, 1.0, 0.5 + k, 0.0, 1.0, 1.0, 1.0, 1.0);
  };
  protoOf(Floor).su = function (b, p, wide, tall, $super) {
    tall = tall === VOID ? 30.0 : tall;
    var tmp;
    if ($super === VOID) {
      this.ru(b, p, wide, tall);
      tmp = Unit_instance;
    } else {
      tmp = $super.ru.call(this, b, p, wide, tall);
    }
    return tmp;
  };
  var Floor_instance;
  function Floor_getInstance() {
    if (Floor_instance == null)
      new Floor();
    return Floor_instance;
  }
  function f($this, a, b) {
    return a + (b - a) * $this.mv_1.pv();
  }
  function add_0($this, k, px, py, pz, ax, ay, az, t, a, b, c, al, g, d, sp) {
    al = al === VOID ? 1.0 : al;
    g = g === VOID ? 0.0 : g;
    d = d === VOID ? 0.0 : d;
    sp = sp === VOID ? 0.0 : sp;
    var i = $this.lv_1;
    $this.lv_1 = ($this.lv_1 + 1 | 0) % $this.tu_1 | 0;
    $this.iv_1[i] = k;
    $this.uu_1[i] = px;
    $this.vu_1[i] = py;
    $this.wu_1[i] = pz;
    $this.xu_1[i] = ax;
    $this.yu_1[i] = ay;
    $this.zu_1[i] = az;
    $this.av_1[i] = 0.0;
    $this.bv_1[i] = t;
    $this.cv_1[i] = a;
    $this.dv_1[i] = b;
    $this.ev_1[i] = c;
    $this.fv_1[i] = al;
    $this.jv_1[i] = g;
    $this.kv_1[i] = d;
    $this.gv_1[i] = f($this, 0.0, 6.28);
    $this.hv_1[i] = sp;
  }
  function smoke($this, px, py, pz, count, spread, size, c, up) {
    c = c === VOID ? 16777215 : c;
    up = up === VOID ? 1.2 : up;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < count)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = f($this, 0.0, 6.28);
        var v = f($this, 0.3, 1.0) * spread;
        // Inline function 'kotlin.math.cos' call
        var tmp = px + Math.cos(a) * 0.15;
        // Inline function 'kotlin.math.sin' call
        var tmp_0 = pz + Math.sin(a) * 0.15;
        // Inline function 'kotlin.math.cos' call
        var tmp_1 = Math.cos(a) * v;
        var tmp_2 = f($this, 0.3, 1.0) * up;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$5 = Math.sin(a);
        add_0($this, 0, tmp, py, tmp_0, tmp_1, tmp_2, tmp$ret$5 * v, f($this, 0.35, 0.7), size * f($this, 0.4, 0.6), size * f($this, 0.9, 1.3), c, 0.95, -0.4, 3.2, f($this, -1.0, 1.0));
      }
       while (inductionVariable < count);
  }
  function dust($this, px, py, pz, v) {
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 3)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = f($this, 0.0, 6.28);
        var k = 0.5 + 0.5 * v;
        var tmp = px + f($this, -0.45, 0.45);
        var tmp_0 = pz + f($this, -0.45, 0.45);
        // Inline function 'kotlin.math.cos' call
        var tmp_1 = Math.cos(a) * 0.5;
        var tmp_2 = f($this, 0.2, 0.7);
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$3 = Math.sin(a);
        add_0($this, 0, tmp, py, tmp_0, tmp_1, tmp_2, tmp$ret$3 * 0.5, f($this, 0.45, 0.95), f($this, 0.22, 0.4) * k, f($this, 0.7, 1.25) * k, 16248022, f($this, 0.16, 0.34), -0.3, 2.4, f($this, -1.0, 1.0));
      }
       while (inductionVariable < 3);
    return Unit_instance;
  }
  function stars($this, px, py, pz, count, speed, size, c) {
    c = c === VOID ? 16766774 : c;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < count)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = f($this, 0.0, 6.28);
        var v = f($this, 0.5, 1.0) * speed;
        // Inline function 'kotlin.math.cos' call
        var tmp = Math.cos(a) * v;
        var tmp_0 = f($this, 0.5, 1.1) * speed;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$3 = Math.sin(a);
        add_0($this, 1, px, py, pz, tmp, tmp_0, tmp$ret$3 * v * 0.8, f($this, 0.5, 0.85), size * f($this, 0.7, 1.1), 0.0, c, 1.0, 13.0, 1.4, f($this, -7.0, 7.0));
      }
       while (inductionVariable < count);
  }
  function paper($this, px, py, pz, count, speed, up, c) {
    c = c === VOID ? -1 : c;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < count)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = f($this, 0.0, 6.28);
        var v = f($this, 0.2, 1.0) * speed;
        // Inline function 'kotlin.math.cos' call
        var tmp = Math.cos(a) * v;
        var tmp_0 = f($this, 0.6, 1.1) * up;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$3 = Math.sin(a);
        add_0($this, 2, px, py, pz, tmp, tmp_0, tmp$ret$3 * v, f($this, 0.9, 1.7), f($this, 0.13, 0.2), 0.1, c >= 0 && $this.mv_1.q(3) > 0 ? c : get_PAINT()[$this.mv_1.q(8)], 1.0, 9.0, 1.5, f($this, -9.0, 9.0));
      }
       while (inductionVariable < count);
  }
  function Companion_13() {
    this.qv_1 = 0;
    this.rv_1 = 1;
    this.sv_1 = 2;
    this.tv_1 = 3;
    this.uv_1 = 4;
    this.vv_1 = 8;
  }
  var Companion_instance_13;
  function Companion_getInstance_13() {
    return Companion_instance_13;
  }
  function Fx() {
    this.tu_1 = 900;
    this.uu_1 = new Float32Array(this.tu_1);
    this.vu_1 = new Float32Array(this.tu_1);
    this.wu_1 = new Float32Array(this.tu_1);
    this.xu_1 = new Float32Array(this.tu_1);
    this.yu_1 = new Float32Array(this.tu_1);
    this.zu_1 = new Float32Array(this.tu_1);
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = this.tu_1;
    var tmp_2 = new Float32Array(tmp_1);
    while (tmp_0 < tmp_1) {
      tmp_2[tmp_0] = 9.0;
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.av_1 = tmp_2;
    var tmp_3 = this;
    var tmp_4 = 0;
    var tmp_5 = this.tu_1;
    var tmp_6 = new Float32Array(tmp_5);
    while (tmp_4 < tmp_5) {
      tmp_6[tmp_4] = 1.0;
      tmp_4 = tmp_4 + 1 | 0;
    }
    tmp_3.bv_1 = tmp_6;
    this.cv_1 = new Float32Array(this.tu_1);
    this.dv_1 = new Float32Array(this.tu_1);
    this.ev_1 = new Int32Array(this.tu_1);
    this.fv_1 = new Float32Array(this.tu_1);
    this.gv_1 = new Float32Array(this.tu_1);
    this.hv_1 = new Float32Array(this.tu_1);
    this.iv_1 = new Int32Array(this.tu_1);
    this.jv_1 = new Float32Array(this.tu_1);
    this.kv_1 = new Float32Array(this.tu_1);
    this.lv_1 = 0;
    this.mv_1 = new SplittableRandom(new Long(7, 0));
    this.nv_1 = 0.0;
    this.ov_1 = 0.0;
  }
  protoOf(Fx).wv = function (q) {
    var inductionVariable = 0;
    var last = q.xk_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = q.sk_1[i];
        var b = q.tk_1[i];
        var c = q.uk_1[i];
        var tmp;
        var containsUpper = get_PAINT().length - 1 | 0;
        var containsArg = q.vk_1[i];
        if (0 <= containsArg ? containsArg <= containsUpper : false) {
          tmp = get_PAINT()[q.vk_1[i]];
        } else {
          tmp = 16777215;
        }
        var p = tmp;
        var v = q.wk_1[i];
        switch (q.rk_1[i].s1_1) {
          case 0:
            smoke(this, a, b, c, numberToInt(2 + 3 * v), 1.8, 0.55);
            break;
          case 18:
            if (v > 0.0) {
              dust(this, a, b, c, v);
            } else {
              smoke(this, a, b, c, 4, 1.8, 0.6);
              stars(this, a, b, c, 2, 2.4, 0.26, p);
            }

            break;
          case 5:
            dust(this, a, b, c, 1.0);
            break;
          case 1:
            smoke(this, a, b, c, numberToInt(4 * v) + 1 | 0, 2.4, 0.5);
            stars(this, a, b + 0.4, c, numberToInt(4 * v), 3.6, 0.3);
            add_0(this, 3, a, b + 0.2, c, 0.0, 0.0, 0.0, 0.16, 0.5, 1.5 * v, 16773816);
            var tmp_0 = this;
            var tmp0 = this.nv_1;
            // Inline function 'kotlin.math.max' call

            var b_0 = 0.16 * v;
            tmp_0.nv_1 = Math.max(tmp0, b_0);
            break;
          case 2:
            smoke(this, a - 0.7, b, c + 1.2, 2, 1.5, 0.5);
            smoke(this, a + 0.7, b, c + 1.2, 2, 1.5, 0.5);
            break;
          case 4:
            add_0(this, 4, a, 0.12, c, 0.0, 0.0, 0.0, 0.42, 0.6, 3.4, 16773542, 0.9);
            add_0(this, 3, a, b + 0.3, c, 0.0, 0.0, 0.0, 0.24, 1.0, 3.6, 16774860);
            stars(this, a, b, c, 7 + numberToInt(v) | 0, 5.2, 0.4);
            paper(this, a, b, c, 12 + imul(2, numberToInt(v)) | 0, 3.4, 7.5, p);
            var tmp_1 = this;
            // Inline function 'kotlin.math.max' call

            var a_0 = this.nv_1;
            tmp_1.nv_1 = Math.max(a_0, 0.05);
            break;
          case 7:
            smoke(this, a, b, c, 6, 2.0, 0.6, 14677247);
            // Inline function 'kotlin.repeat' call

            var inductionVariable_0 = 0;
            if (inductionVariable_0 < 12)
              do {
                var index = inductionVariable_0;
                inductionVariable_0 = inductionVariable_0 + 1 | 0;
                var t = f(this, 0.0, 6.28);
                // Inline function 'kotlin.math.cos' call
                var tmp_2 = Math.cos(t) * 3.0;
                var tmp_3 = f(this, 2.0, 6.0);
                // Inline function 'kotlin.math.sin' call
                var tmp$ret$5 = Math.sin(t);
                add_0(this, 2, a, b, c, tmp_2, tmp_3, tmp$ret$5 * 3.0, f(this, 0.5, 0.9), f(this, 0.12, 0.22), 0.05, 10872063, 0.95, 16.0, 0.8, f(this, -9.0, 9.0));
              }
               while (inductionVariable_0 < 12);
            break;
          case 8:
            // Inline function 'kotlin.repeat' call

            var inductionVariable_1 = 0;
            if (inductionVariable_1 < 4)
              do {
                var index_0 = inductionVariable_1;
                inductionVariable_1 = inductionVariable_1 + 1 | 0;
                add_0(this, 2, a + f(this, -0.5, 0.5), b, c, f(this, -1.6, 1.6), f(this, 2.0, 4.0), f(this, -1.6, 1.6), 0.5, 0.12, 0.04, 12446719, 0.95, 16.0, 0.8, f(this, -9.0, 9.0));
              }
               while (inductionVariable_1 < 4);
            break;
          case 9:
            // Inline function 'kotlin.math.max' call

            var tmp$ret$8 = Math.max(v, 0.4);
            smoke(this, a, b, c, numberToInt(5 * tmp$ret$8), 1.8, 0.6);
            stars(this, a, b, c, 3, 2.8, 0.28, p);
            break;
          case 10:
            smoke(this, a, b, c, 5, 2.0, 0.6);
            break;
          case 15:
            add_0(this, 4, a, 0.12, c, 0.0, 0.0, 0.0, 0.5, 0.5, 3.0, 16769131);
            stars(this, a, b, c, 10, 4.4, 0.36);
            smoke(this, a, b, c, 5, 2.0, 0.5);
            break;
          case 11:
            smoke(this, a, 0.3, c, 9, 4.0, 0.7);
            add_0(this, 4, a, 0.12, c, 0.0, 0.0, 0.0, 0.5, 0.5, 3.0, 16777215, 0.7);
            break;
          case 12:
            smoke(this, a, b, c, 10, 4.0, 0.8);
            stars(this, a, 1.0, c, 6, 4.0, 0.34);
            var tmp_4 = this;
            // Inline function 'kotlin.math.max' call

            var a_1 = this.nv_1;
            tmp_4.nv_1 = Math.max(a_1, 0.16);
            break;
          case 13:
            add_0(this, 4, a, 0.2, c, 0.0, 0.0, 0.0, 0.6, 1.0, 9.0, 16769131, 0.8);
            add_0(this, 4, a, 0.2, c, 0.0, 0.0, 0.0, 0.85, 0.5, 9.0, 16777215, 0.6);
            break;
          case 16:
            this.ov_1 = 1.6;
            break;
          case 20:
            smoke(this, a, b, c, 4, 1.6, 0.5, 16248022);
            break;
          case 22:
            add_0(this, 8, a, b, c, f(this, -1.5, 1.5), f(this, 3.0, 7.5), f(this, -0.5, 1.2), f(this, 0.45, 0.8), f(this, 0.26, 0.42), 0.06, p, 1.0, 15.0, 0.6, f(this, -5.0, 5.0));
            if (this.mv_1.q(4) === 0) {
              add_0(this, 1, a, b, c + 0.2, f(this, -1.0, 1.0), f(this, 2.0, 5.0), 0.0, f(this, 0.4, 0.7), f(this, 0.25, 0.42), 0.0, 16774064, 1.0, 9.0, 1.0, f(this, -6.0, 6.0));
            }

            break;
          default:
            break;
        }
      }
       while (inductionVariable < last);
  };
  protoOf(Fx).xv = function (dt, f0) {
    var tmp = this;
    var tmp_0 = this.nv_1;
    // Inline function 'kotlin.math.exp' call
    var x = -dt * 11.0;
    tmp.nv_1 = tmp_0 * Math.exp(x);
    if (this.ov_1 > 0.0) {
      var was = this.ov_1;
      this.ov_1 = this.ov_1 - dt;
      var m = (f0[1] + f0[3]) / 2;
      if (!(numberToInt(was * 9) === numberToInt(this.ov_1 * 9))) {
        paper(this, f0[0] + 1.0, 1.0, m + 6.0, 9, 6.0, 17.0);
        paper(this, f0[2] - 1.0, 1.0, m + 6.0, 9, 6.0, 17.0);
        stars(this, f(this, f0[0], f0[2]) * 0.7, 2.0, m + f(this, -6.0, 6.0), 3, 5.0, 0.42);
      }
    }
    var inductionVariable = 0;
    var last = this.tu_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.av_1[i] < this.bv_1[i]) {
          var _array__4zh2yp = this.av_1;
          _array__4zh2yp[i] = _array__4zh2yp[i] + dt;
          // Inline function 'kotlin.math.exp' call
          var x_0 = -this.kv_1[i] * dt;
          var d = Math.exp(x_0);
          var _array__4zh2yp_0 = this.xu_1;
          _array__4zh2yp_0[i] = _array__4zh2yp_0[i] * d;
          var _array__4zh2yp_1 = this.zu_1;
          _array__4zh2yp_1[i] = _array__4zh2yp_1[i] * d;
          this.yu_1[i] = this.yu_1[i] * d - this.jv_1[i] * dt;
          var _array__4zh2yp_2 = this.uu_1;
          _array__4zh2yp_2[i] = _array__4zh2yp_2[i] + this.xu_1[i] * dt;
          var _array__4zh2yp_3 = this.vu_1;
          _array__4zh2yp_3[i] = _array__4zh2yp_3[i] + this.yu_1[i] * dt;
          var _array__4zh2yp_4 = this.wu_1;
          _array__4zh2yp_4[i] = _array__4zh2yp_4[i] + this.zu_1[i] * dt;
          var _array__4zh2yp_5 = this.gv_1;
          _array__4zh2yp_5[i] = _array__4zh2yp_5[i] + this.hv_1[i] * dt;
          if (this.vu_1[i] < 0.08 && !(this.iv_1[i] === 4)) {
            this.vu_1[i] = 0.08;
            this.yu_1[i] = -this.yu_1[i] * 0.25;
            var _array__4zh2yp_6 = this.xu_1;
            _array__4zh2yp_6[i] = _array__4zh2yp_6[i] * 0.8;
            var _array__4zh2yp_7 = this.zu_1;
            _array__4zh2yp_7[i] = _array__4zh2yp_7[i] * 0.8;
          }
        }
      }
       while (inductionVariable < last);
  };
  protoOf(Fx).yv = function (b) {
    var inductionVariable = 0;
    var last = this.tu_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.av_1[i] < this.bv_1[i]) {
          var t = this.av_1[i] / this.bv_1[i];
          var tmp;
          switch (this.iv_1[i]) {
            case 0:
              tmp = 1 - (1 - t) * (1 - t);
              break;
            case 1:
              tmp = t * t * t;
              break;
            case 2:
              // Inline function 'kotlin.math.max' call

              var b_0 = t * 4 - 3;
              tmp = Math.max(0.0, b_0);
              break;
            default:
              tmp = 1 - (1 - t) * (1 - t) * (1 - t);
              break;
          }
          var grow = tmp;
          var s = this.cv_1[i] + (this.dv_1[i] - this.cv_1[i]) * grow;
          var tmp_0 = this.fv_1[i];
          var tmp_1;
          switch (this.iv_1[i]) {
            case 0:
              // Inline function 'kotlin.math.min' call

              var b_1 = (1 - t) * 1.6;
              tmp_1 = 0.78 * Math.min(1.0, b_1);
              break;
            case 3:
              tmp_1 = 1 - t;
              break;
            case 4:
              tmp_1 = 1 - t * t;
              break;
            default:
              // Inline function 'kotlin.math.min' call

              var b_2 = (1 - t) * 6;
              tmp_1 = Math.min(1.0, b_2);
              break;
          }
          var a = tmp_0 * tmp_1;
          b.zv(this.uu_1[i], this.vu_1[i], this.wu_1[i], s, red(this.ev_1[i]), green(this.ev_1[i]), blue(this.ev_1[i]), a, this.gv_1[i], this.iv_1[i], t, this.av_1[i] * 9.0 + i);
        }
      }
       while (inductionVariable < last);
  };
  protoOf(Fx).s3 = function () {
    fill_0(this.av_1, 9.0);
    this.nv_1 = 0.0;
    this.ov_1 = 0.0;
  };
  function Glyphs() {
    this.aw_1 = 10;
    this.bw_1 = 11;
    this.cw_1 = 12;
    this.dw_1 = 13;
    this.ew_1 = 14;
    this.fw_1 = 15;
    this.gw_1 = 16;
    this.hw_1 = 17;
    this.iw_1 = 18;
    this.jw_1 = 19;
    this.kw_1 = 20;
    this.lw_1 = 24;
    this.mw_1 = 0.4883;
    this.nw_1 = 0.125;
    this.ow_1 = 9.765625E-4;
  }
  protoOf(Glyphs).pw = function (b, i, x, y, z, size, color, alpha, ox, oy, ground) {
    var u = (i % 8 | 0) * 0.125;
    var v = (i / 8 | 0) * 0.125;
    b.qw(x, y, z, ground ? 1.0 : 0.0, ox, oy, size, size, u + 9.765625E-4, v + 9.765625E-4, u + 0.125 - 9.765625E-4, v + 0.125 - 9.765625E-4, red(color), green(color), blue(color), alpha);
  };
  protoOf(Glyphs).rw = function (b, i, x, y, z, size, color, alpha, ox, oy, ground, $super) {
    color = color === VOID ? 16777215 : color;
    alpha = alpha === VOID ? 1.0 : alpha;
    ox = ox === VOID ? 0.0 : ox;
    oy = oy === VOID ? 0.0 : oy;
    ground = ground === VOID ? false : ground;
    var tmp;
    if ($super === VOID) {
      this.pw(b, i, x, y, z, size, color, alpha, ox, oy, ground);
      tmp = Unit_instance;
    } else {
      tmp = $super.pw.call(this, b, i, x, y, z, size, color, alpha, ox, oy, ground);
    }
    return tmp;
  };
  protoOf(Glyphs).sw = function (b, value, x, y, z, size, color, alpha, oy, ground) {
    var n = 1;
    var t = value;
    while (t >= 10) {
      t = t / 10 | 0;
      n = n + 1 | 0;
    }
    var step = 0.4883 * size * 1.86;
    t = value;
    var inductionVariable = n - 1 | 0;
    if (0 <= inductionVariable)
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        this.pw(b, t % 10 | 0, x, y, z, size, color, alpha, (k - (n - 1 | 0) / 2.0) * step, oy, ground);
        t = t / 10 | 0;
      }
       while (0 <= inductionVariable);
  };
  protoOf(Glyphs).tw = function (b, value, x, y, z, size, color, alpha, oy, ground, $super) {
    color = color === VOID ? 16777215 : color;
    alpha = alpha === VOID ? 1.0 : alpha;
    oy = oy === VOID ? 0.0 : oy;
    ground = ground === VOID ? false : ground;
    var tmp;
    if ($super === VOID) {
      this.sw(b, value, x, y, z, size, color, alpha, oy, ground);
      tmp = Unit_instance;
    } else {
      tmp = $super.sw.call(this, b, value, x, y, z, size, color, alpha, oy, ground);
    }
    return tmp;
  };
  var Glyphs_instance;
  function Glyphs_getInstance() {
    return Glyphs_instance;
  }
  function Gpu() {
  }
  var static_init_called_4;
  function static_init_4() {
    if (static_init_called_4)
      return Unit_instance;
    static_init_called_4 = true;
    Blend_NONE_instance = new Blend('NONE', 0);
    Blend_ALPHA_instance = new Blend('ALPHA', 1);
    Blend_PREMULTIPLIED_instance = new Blend('PREMULTIPLIED', 2);
  }
  var Blend_NONE_instance;
  var Blend_ALPHA_instance;
  var Blend_PREMULTIPLIED_instance;
  function Blend(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var static_init_called_5;
  function static_init_5() {
    if (static_init_called_5)
      return Unit_instance;
    static_init_called_5 = true;
    Cull_NONE_instance = new Cull('NONE', 0);
    Cull_BACK_instance = new Cull('BACK', 1);
    Cull_FRONT_instance = new Cull('FRONT', 2);
  }
  var Cull_NONE_instance;
  var Cull_BACK_instance;
  var Cull_FRONT_instance;
  function Cull(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Program(gpu, vs, fs) {
    this.ux_1 = gpu;
    this.vx_1 = this.ux_1.uw(vs, fs);
    this.wx_1 = HashMap_init_$Create$();
  }
  protoOf(Program).xx = function () {
    return this.ux_1.vw(this.vx_1);
  };
  protoOf(Program).mq = function (n) {
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = this.wx_1;
    var value = this_0.o1(n);
    var tmp;
    if (value == null) {
      var answer = this.ux_1.ww(this.vx_1, n);
      this_0.d3(n, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    return tmp;
  };
  function int_0($this, b, o) {
    return b[o] & 255 | (b[o + 1 | 0] & 255) << 8 | (b[o + 2 | 0] & 255) << 16 | b[o + 3 | 0] << 24;
  }
  function Companion_14() {
    this.yx_1 = 24;
  }
  protoOf(Companion_14).zx = function (gpu, b) {
    return new Shape(gpu, b, int_0(this, b, 4), int_0(this, b, 8));
  };
  var Companion_instance_14;
  function Companion_getInstance_14() {
    return Companion_instance_14;
  }
  function Shape(gpu, data, vertices, indices) {
    this.ay_1 = gpu;
    this.by_1 = indices;
    this.cy_1 = this.ay_1.cx(data, 12, imul(vertices, 24), 12 + imul(vertices, 24) | 0, imul(this.by_1, 2));
  }
  protoOf(Shape).dy = function () {
    return this.ay_1.ex(this.cy_1);
  };
  function Batch(shape, shadow) {
    shadow = shadow === VOID ? null : shadow;
    this.dt_1 = shape;
    this.et_1 = shadow;
    this.ft_1 = new Float32Array(512);
    this.gt_1 = 0;
    this.ht_1 = 0;
  }
  protoOf(Batch).qw = function (x, y, z, yaw, scale, pitch, roll, squash, r, g, b, glow, p0, p1, p2, p3) {
    if (imul(this.gt_1, 16) === this.ft_1.length)
      this.ft_1 = copyOf_1(this.ft_1, imul(this.ft_1.length, 2));
    var d = this.ft_1;
    var _unary__edvuaz = this.gt_1;
    this.gt_1 = _unary__edvuaz + 1 | 0;
    var o = imul(_unary__edvuaz, 16);
    d[o] = x;
    d[o + 1 | 0] = y;
    d[o + 2 | 0] = z;
    d[o + 3 | 0] = yaw;
    d[o + 4 | 0] = scale;
    d[o + 5 | 0] = pitch;
    d[o + 6 | 0] = roll;
    d[o + 7 | 0] = squash;
    d[o + 8 | 0] = r;
    d[o + 9 | 0] = g;
    d[o + 10 | 0] = b;
    d[o + 11 | 0] = glow;
    d[o + 12 | 0] = p0;
    d[o + 13 | 0] = p1;
    d[o + 14 | 0] = p2;
    d[o + 15 | 0] = p3;
  };
  protoOf(Batch).zv = function (x, y, z, yaw, scale, pitch, roll, squash, r, g, b, glow, p0, p1, p2, p3, $super) {
    scale = scale === VOID ? 1.0 : scale;
    pitch = pitch === VOID ? 0.0 : pitch;
    roll = roll === VOID ? 0.0 : roll;
    squash = squash === VOID ? 0.0 : squash;
    r = r === VOID ? 1.0 : r;
    g = g === VOID ? 1.0 : g;
    b = b === VOID ? 1.0 : b;
    glow = glow === VOID ? 0.0 : glow;
    p0 = p0 === VOID ? 0.0 : p0;
    p1 = p1 === VOID ? 0.0 : p1;
    p2 = p2 === VOID ? 0.0 : p2;
    p3 = p3 === VOID ? 0.0 : p3;
    var tmp;
    if ($super === VOID) {
      this.qw(x, y, z, yaw, scale, pitch, roll, squash, r, g, b, glow, p0, p1, p2, p3);
      tmp = Unit_instance;
    } else {
      tmp = $super.qw.call(this, x, y, z, yaw, scale, pitch, roll, squash, r, g, b, glow, p0, p1, p2, p3);
    }
    return tmp;
  };
  protoOf(Batch).it = function (x, y, z, wide, upY, upZ, u0, v0, u1, v1, l, r, d, t) {
    return this.qw(x, y, z, wide, 0.0, upY, upZ, 0.0, u0, v0, u1, v1, l, r, d, t);
  };
  protoOf(Batch).ey = function (x, y, z, wide, upY, upZ, u0, v0, u1, v1, l, r, d, t, $super) {
    l = l === VOID ? 1.0 : l;
    r = r === VOID ? 1.0 : r;
    d = d === VOID ? 1.0 : d;
    t = t === VOID ? 1.0 : t;
    var tmp;
    if ($super === VOID) {
      this.it(x, y, z, wide, upY, upZ, u0, v0, u1, v1, l, r, d, t);
      tmp = Unit_instance;
    } else {
      tmp = $super.it.call(this, x, y, z, wide, upY, upZ, u0, v0, u1, v1, l, r, d, t);
    }
    return tmp;
  };
  function M4() {
  }
  protoOf(M4).fy = function (o, a, b) {
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var c = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 3)
          do {
            var r = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            o[imul(c, 4) + r | 0] = a[r] * b[imul(c, 4)] + a[4 + r | 0] * b[imul(c, 4) + 1 | 0] + a[8 + r | 0] * b[imul(c, 4) + 2 | 0] + a[12 + r | 0] * b[imul(c, 4) + 3 | 0];
          }
           while (inductionVariable_0 <= 3);
      }
       while (inductionVariable <= 3);
  };
  protoOf(M4).gy = function (o, ex, ey, ez, tx, ty, tz, ux, uy, uz) {
    var fx = tx - ex;
    var fy = ty - ey;
    var fz = tz - ez;
    // Inline function 'kotlin.math.sqrt' call
    var x = fx * fx + fy * fy + fz * fz;
    var l = 1 / Math.sqrt(x);
    fx = fx * l;
    fy = fy * l;
    fz = fz * l;
    var sx = fy * uz - fz * uy;
    var sy = fz * ux - fx * uz;
    var sz = fx * uy - fy * ux;
    // Inline function 'kotlin.math.sqrt' call
    var x_0 = sx * sx + sy * sy + sz * sz;
    var k = 1 / Math.sqrt(x_0);
    sx = sx * k;
    sy = sy * k;
    sz = sz * k;
    var vx = sy * fz - sz * fy;
    var vy = sz * fx - sx * fz;
    var vz = sx * fy - sy * fx;
    o[0] = sx;
    o[1] = vx;
    o[2] = -fx;
    o[3] = 0.0;
    o[4] = sy;
    o[5] = vy;
    o[6] = -fy;
    o[7] = 0.0;
    o[8] = sz;
    o[9] = vz;
    o[10] = -fz;
    o[11] = 0.0;
    o[12] = -(sx * ex + sy * ey + sz * ez);
    o[13] = -(vx * ex + vy * ey + vz * ez);
    o[14] = fx * ex + fy * ey + fz * ez;
    o[15] = 1.0;
  };
  protoOf(M4).hy = function (o, fovDegrees, aspect, near, far) {
    fill_0(o, 0.0);
    // Inline function 'kotlin.math.tan' call
    var x = fovDegrees * 3.1415927 / 360;
    var f = 1 / Math.tan(x);
    o[0] = f / aspect;
    o[5] = f;
    o[10] = (far + near) / (near - far);
    o[11] = -1.0;
    o[14] = 2 * far * near / (near - far);
  };
  protoOf(M4).iy = function (o, l, r, b, t, near, far) {
    fill_0(o, 0.0);
    o[0] = 2 / (r - l);
    o[5] = 2 / (t - b);
    o[10] = -2 / (far - near);
    o[12] = -(r + l) / (r - l);
    o[13] = -(t + b) / (t - b);
    o[14] = -(far + near) / (far - near);
    o[15] = 1.0;
  };
  var M4_instance;
  function M4_getInstance() {
    return M4_instance;
  }
  function Blend_NONE_getInstance() {
    static_init_4();
    return Blend_NONE_instance;
  }
  function Blend_ALPHA_getInstance() {
    static_init_4();
    return Blend_ALPHA_instance;
  }
  function Blend_PREMULTIPLIED_getInstance() {
    static_init_4();
    return Blend_PREMULTIPLIED_instance;
  }
  function Cull_NONE_getInstance() {
    static_init_5();
    return Cull_NONE_instance;
  }
  function Cull_BACK_getInstance() {
    static_init_5();
    return Cull_BACK_instance;
  }
  function Cull_FRONT_getInstance() {
    static_init_5();
    return Cull_FRONT_instance;
  }
  function get_PAINT() {
    _init_properties_Look_kt__3w9ku7();
    return PAINT;
  }
  var PAINT;
  function get_LOOKS() {
    _init_properties_Look_kt__3w9ku7();
    return LOOKS;
  }
  var LOOKS;
  function Look(floor, tint, sky, sun, earth, shade, tray) {
    this.os_1 = floor;
    this.ps_1 = tint;
    this.qs_1 = sky;
    this.rs_1 = sun;
    this.ss_1 = earth;
    this.ts_1 = shade;
    this.us_1 = tray;
  }
  function red(_this__u8e3s4) {
    _init_properties_Look_kt__3w9ku7();
    return (_this__u8e3s4 >> 16 & 255) / 255.0;
  }
  function green(_this__u8e3s4) {
    _init_properties_Look_kt__3w9ku7();
    return (_this__u8e3s4 >> 8 & 255) / 255.0;
  }
  function blue(_this__u8e3s4) {
    _init_properties_Look_kt__3w9ku7();
    return (_this__u8e3s4 & 255) / 255.0;
  }
  var properties_initialized_Look_kt_8s0e2n;
  function _init_properties_Look_kt__3w9ku7() {
    if (!properties_initialized_Look_kt_8s0e2n) {
      properties_initialized_Look_kt_8s0e2n = true;
      // Inline function 'kotlin.intArrayOf' call
      PAINT = new Int32Array([15874635, 3046911, 3129166, 16762394, 10178546, 16745504, 16741564, 2345192, 10117960, 15331064]);
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      LOOKS = [new Look(16770778, 16774896, 13484778, 16769220, 9994382, 15255984, 15913900), new Look(16777215, 16777215, 12571384, 16773594, 10521746, 15323038, 15782560), new Look(16765614, 16773602, 13482980, 16766632, 9729164, 14263934, 15713944), new Look(8227020, 14475000, 10464754, 14276351, 5987478, 4870280, 12762332)];
    }
  }
  function hash_0($this, p, flip) {
    var h = _UInt___init__impl__l7qpdl(-2128831035);
    var inductionVariable = 0;
    if (inductionVariable < 45)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 64)
          do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var tmp0 = h;
            // Inline function 'kotlin.toUInt' call
            var this_0 = p[imul(y, 64) + (flip ? 63 - x | 0 : x) | 0];
            // Inline function 'kotlin.UInt.xor' call
            var other = _UInt___init__impl__l7qpdl(this_0);
            var tmp0_0 = _UInt___init__impl__l7qpdl(_UInt___get_data__impl__f0vqqw(tmp0) ^ _UInt___get_data__impl__f0vqqw(other));
            // Inline function 'kotlin.UInt.times' call
            var other_0 = _UInt___init__impl__l7qpdl(16777619);
            h = _UInt___init__impl__l7qpdl(imul(_UInt___get_data__impl__f0vqqw(tmp0_0), _UInt___get_data__impl__f0vqqw(other_0)));
          }
           while (inductionVariable_0 < 64);
      }
       while (inductionVariable < 45);
    return h;
  }
  function soft($this, x) {
    var w = 0.0;
    var s = 0.0;
    // Inline function 'kotlin.math.max' call
    var b = x - 2 | 0;
    var inductionVariable = Math.max(0, b);
    // Inline function 'kotlin.math.min' call
    var b_0 = x + 2 | 0;
    var last = Math.min(63, b_0);
    if (inductionVariable <= last)
      do {
        var u = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var g = Companion_getInstance_15().tm_1[abs_0(u - x | 0)];
        w = w + g;
        s = s + g * $this.ny_1[u];
      }
       while (!(u === last));
    return s / w;
  }
  function Companion_15() {
    Companion_instance_15 = this;
    this.sm_1 = 48;
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = new Float32Array(3);
    while (tmp_0 < 3) {
      var tmp_2 = tmp_0;
      // Inline function 'kotlin.math.exp' call
      var x = imul(-tmp_2 | 0, tmp_2) / 2.6;
      tmp_1[tmp_2] = Math.exp(x);
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.tm_1 = tmp_1;
  }
  protoOf(Companion_15).um = function (p) {
    var a = hash_0(this, p, false);
    var b = hash_0(this, p, true);
    var tmp = 'pic/' + padStart(toString_4(minOf(a, b), 16), 8, _Char___init__impl__6a9atx(48)) + '.webp';
    // Inline function 'kotlin.UInt.compareTo' call
    var tmp$ret$0 = uintCompare(_UInt___get_data__impl__f0vqqw(b), _UInt___get_data__impl__f0vqqw(a));
    return to(tmp, tmp$ret$0 < 0);
  };
  var Companion_instance_15;
  function Companion_getInstance_15() {
    if (Companion_instance_15 == null)
      new Companion_15();
    return Companion_instance_15;
  }
  function Relief() {
    Companion_getInstance_15();
    this.jy_1 = new Float32Array(12288);
    this.ky_1 = new Float32Array(2880);
    this.ly_1 = new Float32Array(2880);
    this.my_1 = new Int8Array(2880);
    this.ny_1 = new Float32Array(64);
  }
  protoOf(Relief).oy = function (p) {
    var inductionVariable = 0;
    if (inductionVariable < 64)
      do {
        var x = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var h = p.yy_1[x];
        var d = p.zy_1[x];
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 45)
          $l$loop: do {
            var y = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var i = imul(y, 64) + x | 0;
            if (h === 0) {
              this.ky_1[i] = 0.0;
              this.ly_1[i] = 0.0;
              this.my_1[i] = 0;
              continue $l$loop;
            }
            // Inline function 'kotlin.math.max' call
            var b = y - d;
            var s = Math.max(0.0, b);
            var k = numberToInt(s);
            // Inline function 'kotlin.math.min' call
            var b_0 = h - 1 | 0;
            var tmp$ret$1 = Math.min(k, b_0);
            var a = p.cz(x, tmp$ret$1);
            var ax = (a % 64 | 0) - x | 0;
            var tmp = 44 - (a / 64 | 0) | 0;
            // Inline function 'kotlin.math.max' call
            var b_1 = (k - h | 0) + 1 | 0;
            var ay = tmp + Math.max(0, b_1) | 0;
            var f = s - k;
            var ox = ax;
            var oy = ay + f;
            if (f > 0.0 && (k + 1 | 0) < h) {
              var b_2 = p.cz(x, k + 1 | 0);
              var bx = (b_2 % 64 | 0) - x | 0;
              var by = 44 - (b_2 / 64 | 0) | 0;
              if ((abs_0(bx - ax | 0) + abs_0((by - ay | 0) - 1 | 0) | 0) < 4) {
                ox = ox + (bx - ax | 0) * f;
                oy = ay + (by - ay | 0) * f;
              } else if (f >= 0.5) {
                ox = bx;
                oy = (by - 1 | 0) + f;
              }
            }
            this.ky_1[i] = ox;
            this.ly_1[i] = oy - y;
            var q = numberToInt(s + 0.5);
            this.my_1[i] = q < h ? toByte(p.dz(x, q) + 1 | 0) : 0;
          }
           while (inductionVariable_0 < 45);
      }
       while (inductionVariable < 64);
    var o = this.jy_1;
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < 45)
      do {
        var y_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var inductionVariable_2 = 0;
        if (inductionVariable_2 < 64)
          do {
            var x_0 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var i_0 = imul(y_0, 64) + x_0 | 0;
            var c = this.my_1[i_0];
            var sx = this.ky_1[i_0];
            var sy = this.ly_1[i_0];
            if (c > 0) {
              var w = 0.0;
              var ux = 0.0;
              var uy = 0.0;
              // Inline function 'kotlin.math.max' call
              var b_3 = y_0 - 2 | 0;
              var inductionVariable_3 = Math.max(0, b_3);
              // Inline function 'kotlin.math.min' call
              var b_4 = y_0 + 2 | 0;
              var last = Math.min(44, b_4);
              if (inductionVariable_3 <= last)
                do {
                  var v = inductionVariable_3;
                  inductionVariable_3 = inductionVariable_3 + 1 | 0;
                  // Inline function 'kotlin.math.max' call
                  var b_5 = x_0 - 2 | 0;
                  var inductionVariable_4 = Math.max(0, b_5);
                  // Inline function 'kotlin.math.min' call
                  var b_6 = x_0 + 2 | 0;
                  var last_0 = Math.min(63, b_6);
                  if (inductionVariable_4 <= last_0)
                    $l$loop_0: do {
                      var u = inductionVariable_4;
                      inductionVariable_4 = inductionVariable_4 + 1 | 0;
                      var j = imul(v, 64) + u | 0;
                      var tmp_0;
                      if (this.my_1[j] <= 0) {
                        tmp_0 = true;
                      } else {
                        // Inline function 'kotlin.math.abs' call
                        var x_1 = this.ky_1[j] - sx;
                        var tmp_1 = Math.abs(x_1);
                        // Inline function 'kotlin.math.abs' call
                        var x_2 = this.ly_1[j] - sy;
                        tmp_0 = tmp_1 + Math.abs(x_2) > 4.0;
                      }
                      if (tmp_0)
                        continue $l$loop_0;
                      var g = Companion_getInstance_15().tm_1[abs_0(v - y_0 | 0)] * Companion_getInstance_15().tm_1[abs_0(u - x_0 | 0)];
                      w = w + g;
                      ux = ux + g * this.ky_1[j];
                      uy = uy + g * this.ly_1[j];
                    }
                     while (!(u === last_0));
                }
                 while (!(v === last));
              ux = ux / w;
              uy = uy / w;
              var fx = coerceIn(numberToInt(x_0 + ux + 0.5), 0, 63);
              var fy = coerceIn(numberToInt(y_0 + uy + 0.5), 0, 44);
              if ((p.py_1[imul(44 - fy | 0, 64) + fx | 0] + 1 | 0) === c) {
                sx = ux;
                sy = uy;
              }
            }
            var at = imul(i_0, 4);
            o[at] = sx;
            o[at + 1 | 0] = sy;
            o[at + 2 | 0] = c;
            o[at + 3 | 0] = 1.0;
          }
           while (inductionVariable_2 < 64);
      }
       while (inductionVariable_1 < 45);
    var row = 12032;
    var inductionVariable_5 = 0;
    if (inductionVariable_5 < 64)
      do {
        var x_3 = inductionVariable_5;
        inductionVariable_5 = inductionVariable_5 + 1 | 0;
        this.ny_1[x_3] = p.yy_1[x_3] + (p.yy_1[x_3] > 0 ? p.zy_1[x_3] : 0.0);
      }
       while (inductionVariable_5 < 64);
    var inductionVariable_6 = 0;
    if (inductionVariable_6 < 64)
      do {
        var x_4 = inductionVariable_6;
        inductionVariable_6 = inductionVariable_6 + 1 | 0;
        var h_0 = soft(this, x_4);
        var tmp_2 = row + imul(x_4, 4) | 0;
        var tmp_3;
        if (p.yy_1[x_4] === 0) {
          // Inline function 'kotlin.math.min' call
          tmp_3 = Math.min(h_0, 0.15);
        } else {
          tmp_3 = h_0;
        }
        o[tmp_2] = tmp_3;
      }
       while (inductionVariable_6 < 64);
    var inductionVariable_7 = 0;
    if (inductionVariable_7 < 64)
      do {
        var x_5 = inductionVariable_7;
        inductionVariable_7 = inductionVariable_7 + 1 | 0;
        this.ny_1[x_5] = p.zy_1[x_5];
      }
       while (inductionVariable_7 < 64);
    var inductionVariable_8 = 0;
    if (inductionVariable_8 < 64)
      do {
        var x_6 = inductionVariable_8;
        inductionVariable_8 = inductionVariable_8 + 1 | 0;
        var tmp_4 = (row + imul(x_6, 4) | 0) + 1 | 0;
        var tmp0 = soft(this, x_6);
        // Inline function 'kotlin.math.min' call
        var b_7 = p.zy_1[x_6] + 0.6;
        o[tmp_4] = Math.min(tmp0, b_7);
      }
       while (inductionVariable_8 < 64);
  };
  function get_FLEETS() {
    _init_properties_Scene_kt__amsuee();
    return FLEETS;
  }
  var FLEETS;
  function get_SIZES() {
    _init_properties_Scene_kt__amsuee();
    return SIZES;
  }
  var SIZES;
  function get_BASICS() {
    _init_properties_Scene_kt__amsuee();
    return BASICS;
  }
  var BASICS;
  function get_ARROW() {
    _init_properties_Scene_kt__amsuee();
    return ARROW;
  }
  var ARROW;
  function read_1($this, n) {
    var s = Companion_instance_14.zx($this.oz_1.vd_1, $this.oz_1.wd_1(n));
    // Inline function 'kotlin.collections.plusAssign' call
    $this.fz_1.f(s);
    return s;
  }
  function _get_look__d9xj0s($this) {
    return $this.zd_1.ms_1;
  }
  function closeUp($this, f) {
    var tmp = -7.6;
    var tmp_0 = -9.7;
    // Inline function 'kotlin.math.min' call
    var b = f[3];
    var tmp$ret$0 = Math.min(10.5, b);
    // Inline function 'kotlin.floatArrayOf' call
    return new Float32Array([tmp, tmp_0, 7.6, tmp$ret$0]);
  }
  function _get_body__d4fd9l($this) {
    var tmp = $this.af_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('body');
    }
  }
  function _get_cast__d4qj1o($this) {
    var tmp = $this.bf_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('cast');
    }
  }
  function _get_skin__ddpeum($this) {
    var tmp = $this.cf_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('skin');
    }
  }
  function _get_heap__d7join($this) {
    var tmp = $this.df_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('heap');
    }
  }
  function _get_blob__d4dnwu($this) {
    var tmp = $this.ef_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('blob');
    }
  }
  function _get_part__dbvu0o($this) {
    var tmp = $this.ff_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('part');
    }
  }
  function _get_glyph__h1hxaz($this) {
    var tmp = $this.gf_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('glyph');
    }
  }
  function _get_floor__hipy2j($this) {
    var tmp = $this.hf_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('floor');
    }
  }
  function _get_sand__ddj4g7($this) {
    var tmp = $this.if_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('sand');
    }
  }
  function _get_hollow__f6bu9w($this) {
    var tmp = $this.jf_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('hollow');
    }
  }
  function Set($outer, id) {
    this.oz_1 = $outer;
    this.ez_1 = id;
    this.fz_1 = ArrayList_init_$Create$();
    var tmp = this;
    // Inline function 'kotlin.collections.map' call
    var this_0 = get_SIZES();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$2 = read_1(this, get_FLEETS().o(this.ez_1) + '_' + item + '_lo');
      destination.f(tmp$ret$2);
    }
    tmp.gz_1 = destination;
    var tmp_0 = this;
    var tmp_1 = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_2 = Array(3);
    while (tmp_1 < 3) {
      var tmp_3 = tmp_1;
      tmp_2[tmp_3] = new Batch(read_1(this, get_FLEETS().o(this.ez_1) + '_' + get_SIZES().o(tmp_3) + '_shut'), this.gz_1.o(tmp_3));
      tmp_1 = tmp_1 + 1 | 0;
    }
    tmp_0.hz_1 = tmp_2;
    var tmp_4 = this;
    var tmp_5 = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_6 = Array(3);
    while (tmp_5 < 3) {
      var tmp_7 = tmp_5;
      tmp_6[tmp_7] = new Batch(read_1(this, get_FLEETS().o(this.ez_1) + '_' + get_SIZES().o(tmp_7) + '_rim'));
      tmp_5 = tmp_5 + 1 | 0;
    }
    tmp_4.iz_1 = tmp_6;
    var tmp_8 = this;
    var tmp_9 = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_10 = Array(3);
    while (tmp_9 < 3) {
      var tmp_11 = tmp_9;
      tmp_10[tmp_11] = new Batch(read_1(this, get_FLEETS().o(this.ez_1) + '_' + get_SIZES().o(tmp_11) + '_load'));
      tmp_9 = tmp_9 + 1 | 0;
    }
    tmp_8.jz_1 = tmp_10;
    var tmp_12 = this;
    var tmp_13 = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_14 = Array(3);
    while (tmp_13 < 3) {
      var tmp_15 = tmp_13;
      tmp_14[tmp_15] = new Batch(this.gz_1.o(tmp_15));
      tmp_13 = tmp_13 + 1 | 0;
    }
    tmp_12.kz_1 = tmp_14;
    var tmp_16 = this;
    var tmp_17;
    if (get_FLEETS().o(this.ez_1) === 'tank') {
      var tmp_18 = 0;
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_19 = Array(3);
      while (tmp_18 < 3) {
        var tmp_20 = tmp_18;
        tmp_19[tmp_20] = new Batch(read_1(this, 'tank_' + get_SIZES().o(tmp_20) + '_glass'));
        tmp_18 = tmp_18 + 1 | 0;
      }
      tmp_17 = tmp_19;
    } else {
      // Inline function 'kotlin.emptyArray' call
      tmp_17 = [];
    }
    tmp_16.lz_1 = tmp_17;
    this.mz_1 = this.oz_1.vd_1.px('skin/' + get_FLEETS().o(this.ez_1) + '.webp');
    var tmp_21 = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp_21.nz_1 = arrayConcat([this.hz_1, this.iz_1, this.jz_1, this.kz_1, this.lz_1]);
  }
  protoOf(Set).pz = function (size) {
    return get_BINS()[imul(this.ez_1, 3) + size | 0];
  };
  protoOf(Set).dy = function () {
    var _iterator__ex2g4s = this.fz_1.g();
    while (_iterator__ex2g4s.h()) {
      var s = _iterator__ex2g4s.i();
      s.dy();
    }
    this.oz_1.vd_1.tx(this.mz_1);
  };
  function _get_arrow__jsldeg($this) {
    var tmp = $this.lf_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('arrow');
    }
  }
  function _get_heli__d7jwi9($this) {
    var tmp = $this.mf_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('heli');
    }
  }
  function _get_rotor__bsfwmh($this) {
    var tmp = $this.nf_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('rotor');
    }
  }
  function _get_depot__ikn3z7($this) {
    var tmp = $this.of_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('depot');
    }
  }
  function _get_pools__cqmejq($this) {
    var tmp = $this.pf_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('pools');
    }
  }
  function _get_blobs__jewp9h($this) {
    var tmp = $this.rf_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('blobs');
    }
  }
  function _get_parts__cy9fyn($this) {
    var tmp = $this.sf_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('parts');
    }
  }
  function _get_signs__bexdc5($this) {
    var tmp = $this.tf_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('signs');
    }
  }
  function _get_sea__e6gkki($this) {
    var tmp = $this.uf_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('sea');
    }
  }
  function _get_isle__d8cmtk($this) {
    var tmp = $this.vf_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('isle');
    }
  }
  function _get_pane__dbvqoz($this) {
    var tmp = $this.wf_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('pane');
    }
  }
  function _get_lot__e6cbj4($this) {
    var tmp = $this.xf_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('lot');
    }
  }
  function _get_beach__jj06r6($this) {
    var tmp = $this.yf_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('beach');
    }
  }
  function _get_bays__d46uvm($this) {
    var tmp = $this.zf_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('bays');
    }
  }
  function _get_fest__d6ggrv($this) {
    var tmp = $this.ag_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('fest');
    }
  }
  function _get_opaque__gufa4q($this) {
    var tmp = $this.bg_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('opaque');
    }
  }
  function _get_fixed__hk7spv($this) {
    var tmp = $this.cg_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('fixed');
    }
  }
  function _get_wave__dfqgs2($this) {
    var tmp = $this.kg_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('wave');
    }
  }
  function _get_hole__d7qaa3($this) {
    var tmp0 = $this.mg_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('hole', 1, tmp, Scene$_get_hole_$ref_780xf6(), null);
    return tmp0.l1();
  }
  function wide($this, w, h) {
    return w > h * 0.62;
  }
  function place($this, x, z, d, sway) {
    sway = sway === VOID ? 0.0 : sway;
    // Inline function 'kotlin.math.cos' call
    var x_0 = $this.we_1;
    var flat = Math.cos(x_0) * d;
    $this.bh_1[0] = x + sway;
    var tmp = $this.bh_1;
    // Inline function 'kotlin.math.sin' call
    var x_1 = $this.we_1;
    tmp[1] = Math.sin(x_1) * d;
    $this.bh_1[2] = z + flat;
    M4_instance.gy($this.pg_1, $this.bh_1[0], $this.bh_1[1], $this.bh_1[2], x + sway, 0.0, z, 0.0, 1.0, 0.0);
    M4_instance.hy($this.qg_1, 21.0, $this.te_1 / $this.ue_1, d * 0.5, d * 2.4);
    M4_instance.fy($this.rg_1, $this.qg_1, $this.pg_1);
  }
  function toScreen($this, x, y, z) {
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.eh_1[i] = $this.rg_1[i] * x + $this.rg_1[4 + i | 0] * y + $this.rg_1[8 + i | 0] * z + $this.rg_1[12 + i | 0];
      }
       while (inductionVariable <= 3);
    $this.eh_1[0] = ($this.eh_1[0] / $this.eh_1[3] * 0.5 + 0.5) * $this.te_1;
    $this.eh_1[1] = (0.5 - $this.eh_1[1] / $this.eh_1[3] * 0.5) * $this.ue_1;
  }
  function aim($this) {
    if ($this.xe_1)
      return Unit_instance;
    var tmp0_safe_receiver = $this.yd_1;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.qz();
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = $this.he_1 ? closeUp($this, tmp1_safe_receiver) : tmp1_safe_receiver;
    }
    var tmp2_elvis_lhs = tmp;
    var tmp_0;
    if (tmp2_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_0 = tmp2_elvis_lhs;
    }
    var f = tmp_0;
    if ($this.te_1 <= 1 || $this.ee_1 - $this.ce_1 < 9 || $this.fe_1 - $this.de_1 < 9)
      return Unit_instance;
    var x = (f[0] + f[2]) / 2;
    var z = (f[1] + f[3]) / 2;
    var d = 60.0;
    var tmp_1;
    if ($this.he_1) {
      tmp_1 = null;
    } else {
      var tmp3_safe_receiver = $this.yd_1;
      tmp_1 = tmp3_safe_receiver == null ? null : tmp3_safe_receiver.rz();
    }
    var top3 = tmp_1;
    var tmp5_elvis_lhs = top3 == null ? null : top3[0];
    var ty = tmp5_elvis_lhs == null ? 0.9 : tmp5_elvis_lhs;
    var tmp7_elvis_lhs = top3 == null ? null : top3[1];
    var tz = tmp7_elvis_lhs == null ? f[1] : tmp7_elvis_lhs;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 24)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        place($this, x, z, d);
        var x0 = 1.0E9;
        var x1 = -1.0E9;
        var y0 = 1.0E9;
        var y1 = -1.0E9;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 3)
          do {
            var i = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            toScreen($this, (i % 2 | 0) === 0 ? f[0] : f[2], i < 2 ? ty : 0.0, i < 2 ? tz : f[3]);
            var tmp0 = x0;
            // Inline function 'kotlin.math.min' call
            var b = $this.eh_1[0];
            x0 = Math.min(tmp0, b);
            var tmp0_0 = x1;
            // Inline function 'kotlin.math.max' call
            var b_0 = $this.eh_1[0];
            x1 = Math.max(tmp0_0, b_0);
            var tmp0_1 = y0;
            // Inline function 'kotlin.math.min' call
            var b_1 = $this.eh_1[1];
            y0 = Math.min(tmp0_1, b_1);
            var tmp0_2 = y1;
            // Inline function 'kotlin.math.max' call
            var b_2 = $this.eh_1[1];
            y1 = Math.max(tmp0_2, b_2);
          }
           while (inductionVariable_0 <= 3);
        var tmp0_3 = (x1 - x0) / ($this.ee_1 - $this.ce_1);
        // Inline function 'kotlin.math.max' call
        var b_3 = (y1 - y0) / ($this.fe_1 - $this.de_1);
        var k = Math.max(tmp0_3, b_3);
        d = d * (1 + (k - 1) * 0.85);
        var tmp_2 = 2 * d;
        // Inline function 'kotlin.math.tan' call
        var x_0 = 21.0 * 0.017453292 / 2;
        var unit = tmp_2 * Math.tan(x_0) / $this.ue_1;
        x = x + ((x0 + x1) / 2 - ($this.ce_1 + $this.ee_1) / 2) * unit;
        var tmp_3 = z;
        var tmp_4 = ((y0 + y1) / 2 - ($this.de_1 + $this.fe_1) / 2) * unit;
        // Inline function 'kotlin.math.sin' call
        var x_1 = $this.we_1;
        z = tmp_3 + tmp_4 / Math.sin(x_1);
      }
       while (inductionVariable < 24);
    $this.yg_1 = x;
    $this.zg_1 = z;
    $this.ah_1 = d;
    if ($this.dh_1) {
      $this.dh_1 = false;
      $this.vg_1 = x;
      $this.wg_1 = z;
      $this.xg_1 = d;
    }
  }
  function fill_2($this, p) {
    var set = ensureNotNull($this.kf_1);
    var indexedObject = _get_fixed__hk7spv($this);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var b = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      b.gt_1 = 0;
    }
    var indexedObject_0 = set.nz_1;
    var inductionVariable_0 = 0;
    var last_0 = indexedObject_0.length;
    while (inductionVariable_0 < last_0) {
      var b_0 = indexedObject_0[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      b_0.gt_1 = 0;
    }
    if ($this.zd_1.ns_1 > 0.0) {
      var _iterator__ex2g4s = $this.qf_1.g();
      while (_iterator__ex2g4s.h()) {
        var q = _iterator__ex2g4s.i();
        var tmp = $this.zd_1.ns_1;
        // Inline function 'kotlin.math.sin' call
        var x = $this.ve_1 * 7.0 + q.zs_1;
        var a = tmp * (1 + 0.04 * Math.sin(x));
        _get_pools__cqmejq($this).zv(q.zs_1, 0.02, q.at_1, q.bt_1, red(q.ct_1), green(q.ct_1), blue(q.ct_1), 0.62 * a, 0.0, 6.0);
      }
    }
    if (p instanceof LotPlay) {
      var tmp_0 = $this.xg_1;
      // Inline function 'kotlin.math.tan' call
      var x_0 = 21.0 * 0.017453292 / 2;
      var tmp_1 = tmp_0 * Math.tan(x_0);
      // Inline function 'kotlin.math.max' call
      var b_1 = $this.te_1 / $this.ue_1;
      var far = tmp_1 * Math.max(1.0, b_1) * 1.35 + 6.0;
      Floor_getInstance().yt(_get_lot__e6cbj4($this), p.jc_1, p.kc_1, wide($this, $this.te_1, $this.ue_1));
      Floor_getInstance().zt(_get_beach__jj06r6($this), p.jc_1, p.kc_1, far, p.kc_1 + 24.0);
      Floor_getInstance().bu(_get_bays__d46uvm($this), p.zc_1);
      if ($this.zd_1.ls_1 >= 0) {
        Floor_getInstance().lu(_get_fest__d6ggrv($this));
      }
    }
    if (p instanceof DropPlay) {
      var tmp_2 = $this.xg_1;
      // Inline function 'kotlin.math.tan' call
      var x_1 = 21.0 * 0.017453292 / 2;
      var tmp_3 = tmp_2 * Math.tan(x_1);
      // Inline function 'kotlin.math.max' call
      var b_2 = $this.te_1 / $this.ue_1;
      var far_0 = tmp_3 * Math.max(1.0, b_2) * 1.35 + 6.0;
      Floor_getInstance().yt(_get_lot__e6cbj4($this), 8.7, 21.2, wide($this, $this.te_1, $this.ue_1));
      Floor_getInstance().zt(_get_beach__jj06r6($this), 8.7, 21.2, far_0, 45.2);
    }
    air($this, p);
    var tmp0_safe_receiver = p.sz();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      board($this, tmp0_safe_receiver);
    }
    if (p instanceof DropPlay) {
      pit_0($this, p);
    }
    // Inline function 'kotlin.math.sin' call
    var x_2 = $this.ve_1 * 6.0;
    var pulse = 0.5 + 0.5 * Math.sin(x_2);
    var lot = p instanceof LotPlay ? p : null;
    var _iterator__ex2g4s_0 = p.zk().g();
    $l$loop: while (_iterator__ex2g4s_0.h()) {
      var c = _iterator__ex2g4s_0.i();
      if (!c.u10_1)
        continue $l$loop;
      var k = c.uz_1.s1_1;
      var bin = set.pz(k);
      var rgb = c.v10_1 ? 8226462 : get_PAINT()[c.vz_1];
      var r = red(rgb);
      var g = green(rgb);
      var b_3 = blue(rgb);
      var sq = coerceIn_0(c.f10_1 * 0.3, -0.16, 0.16);
      var y = c.xz_1 + c.f10_1 * 0.1;
      var inLot = !(lot == null) && lot.al(c.tz_1).equals(State_LOT_getInstance());
      var hit = c.tz_1 === $this.re_1 && !(lot == null);
      var glow = c.j10_1 * c.j10_1 * 0.8 + (hit ? 0.2 + 0.35 * pulse : 0.0) + ($this.se_1 && inLot ? 0.1 + 0.14 * pulse : 0.0);
      var size = c.c10_1 * 0.93;
      _get_blobs__jewp9h($this).zv(c.wz_1, 0.0, c.yz_1, c.zz_1, 1.5 / 2 * c.c10_1 * 0.94, c.uz_1.h11_1 / 2 * c.c10_1 * 0.96, 0.62 / (1 + c.xz_1 * 0.8));
      set.hz_1[k].zv(c.wz_1, y, c.yz_1, c.zz_1, size, c.a10_1, c.b10_1, sq, r, g, b_3, glow, 0.0, 0.0, c.h10_1);
      set.iz_1[k].zv(c.wz_1, y, c.yz_1, c.zz_1, size, c.a10_1, c.b10_1, sq, r, g, b_3, VOID, VOID, VOID, c.h10_1);
      if (c.d10_1 > 0.004) {
        set.jz_1[k].zv(c.wz_1, y, c.yz_1, c.zz_1, size, c.a10_1, c.b10_1, sq, r, g, b_3, 0.0, 0.1 + 0.9 * c.d10_1, bin[0], c.h10_1);
      }
      // Inline function 'kotlin.collections.isNotEmpty' call
      // Inline function 'kotlin.collections.isEmpty' call
      if (!(set.lz_1.length === 0)) {
        set.lz_1[k].zv(c.wz_1, y, c.yz_1, c.zz_1, size, c.a10_1, c.b10_1, sq, r, g, b_3, glow, VOID, VOID, c.h10_1);
      }
      if (c.z10_1) {
        var top = y + (bin[0] + bin[1] * get_ARROW()[set.ez_1]) * size * (1 + sq);
        // Inline function 'kotlin.math.sin' call
        var x_3 = c.zz_1;
        var fx = Math.sin(x_3);
        // Inline function 'kotlin.math.cos' call
        var x_4 = c.zz_1;
        var fz = -Math.cos(x_4);
        var mid = -(bin[3] + bin[bin.length - 1 | 0]) / 2 * size;
        var long = (bin[bin.length - 1 | 0] - bin[3]) * size;
        if (c.v10_1) {
          var o = long * 0.24;
          _get_arrow__jsldeg($this).zv(c.wz_1 + fx * (mid + o), top, c.yz_1 + fz * (mid + o), c.zz_1, c.c10_1 * 0.6, VOID, VOID, VOID, r, g, b_3);
          Glyphs_instance.rw(_get_signs__bexdc5($this), 10, c.wz_1 + fx * (mid - o * 0.8), top + 0.05, c.yz_1 + fz * (mid - o * 0.8), 0.42, VOID, VOID, VOID, VOID, true);
        } else {
          var tmp_4 = _get_arrow__jsldeg($this);
          var tmp_5 = c.wz_1 + fx * mid;
          var tmp_6 = c.yz_1 + fz * mid;
          var tmp_7 = c.zz_1;
          var tmp_8 = c.c10_1;
          // Inline function 'kotlin.math.min' call
          var b_4 = long * 0.62;
          var tmp$ret$12 = Math.min(1.2, b_4);
          tmp_4.zv(tmp_5, top, tmp_6, tmp_7, tmp_8 * tmp$ret$12, VOID, VOID, VOID, r, g, b_3);
          if ($this.ie_1) {
            var back = mid - long * 0.34;
            Glyphs_instance.rw(_get_signs__bexdc5($this), 24 + c.vz_1 | 0, c.wz_1 + fx * back, top + 0.05, c.yz_1 + fz * back, 0.3, VOID, 0.9, VOID, VOID, true);
          }
        }
      }
      if (c.k10_1 > 0.0) {
        var u = (0.75 - c.k10_1) / 0.75;
        var tmp_9 = 0.62 * smooth(u / 0.14);
        // Inline function 'kotlin.math.abs' call
        var x_5 = u - 0.16;
        // Inline function 'kotlin.math.max' call
        var b_5 = 1 - Math.abs(x_5) / 0.1;
        var s = tmp_9 * (1 + 0.35 * Math.max(0.0, b_5)) * (1 - smooth((u - 0.82) / 0.18));
        if (s > 0.02) {
          var tmp_10 = Glyphs_instance;
          var tmp_11 = _get_signs__bexdc5($this);
          var tmp_12 = c.wz_1;
          // Inline function 'kotlin.math.sin' call
          var x_6 = $this.ve_1 * 50.0;
          var tmp$ret$15 = Math.sin(x_6);
          tmp_10.rw(tmp_11, 18, tmp_12 + 0.04 * tmp$ret$15 * (1 - u), 1.7, c.yz_1, s, VOID, VOID, VOID, 0.3);
        }
      }
      if (c.w10_1 > 0 && !(lot == null)) {
        set.kz_1[k].zv(c.wz_1, y - 0.03, c.yz_1, c.zz_1, c.c10_1 * 1.06, VOID, VOID, VOID, 0.62, 0.87, 1.0, 0.12);
        Glyphs_instance.rw(_get_signs__bexdc5($this), 15, c.wz_1, 1.45, c.yz_1, 0.42, VOID, VOID, -0.42);
        Glyphs_instance.tw(_get_signs__bexdc5($this), lot.i11(c.tz_1), c.wz_1 + 0.38, 1.45, c.yz_1, 0.42);
      }
    }
    if (!(lot == null)) {
      ties($this, lot);
    }
    grains($this, p);
    if (p instanceof LotPlay) {
      lotSigns($this, p, pulse);
    }
    $this.be_1.yv(_get_parts__cy9fyn($this));
  }
  function board($this, p) {
    Floor_getInstance().su(_get_sea__e6gkki($this), p, 90.0);
    Floor_getInstance().qu(_get_isle__d8cmtk($this), p);
    var h = p.j11() / 2;
    _get_pane__dbvqoz($this).ey(p.ty_1, p.uy_1 + h * p.ry_1, p.vy_1 - h * p.sy_1, p.k11(), h * p.ry_1, -h * p.sy_1, 0.0, 0.0, 64, 45);
    if (!p.bz_1 && $this.gg_1 === p)
      return Unit_instance;
    p.bz_1 = false;
    $this.gg_1 = p;
    $this.fg_1.oy(p);
    $this.vd_1.rx($this.eg_1, 64, 48, $this.fg_1.jy_1);
  }
  function pit_0($this, p) {
    Floor_getInstance().ru(_get_sea__e6gkki($this), p, 90.0, 36.0);
    Floor_getInstance().mu(_get_isle__d8cmtk($this), p, 35 * p.ri_1);
    var h = p.j11() / 2;
    _get_pane__dbvqoz($this).ey(0.0, p.si_1 + h * p.pi_1, p.ti_1 - h * p.qi_1, p.k11(), h * p.pi_1, -h * p.qi_1, 0.0, 0.0, 64, 80);
    if (p.tj_1) {
      p.tj_1 = false;
      var o = _get_hole__d7qaa3($this);
      var at = 0;
      var g = p.oi_1.gk_1;
      var inductionVariable = 0;
      if (inductionVariable < 80)
        do {
          var y = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var inductionVariable_0 = 0;
          if (inductionVariable_0 < 64)
            do {
              var x = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var c = g.t11(x, y);
              o[at] = c;
              o[at + 1 | 0] = 0.0;
              o[at + 2 | 0] = g.u11(x, y) / 7.0;
              o[at + 3 | 0] = 1.0;
              at = at + 4 | 0;
            }
             while (inductionVariable_0 < 64);
        }
         while (inductionVariable < 80);
      var indexedObject = p.qj_1;
      var inductionVariable_1 = 0;
      var last = indexedObject.length;
      while (inductionVariable_1 < last) {
        var i = indexedObject[inductionVariable_1];
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        o[imul(i, 4) + 1 | 0] = 1.0;
      }
      $this.vd_1.rx($this.lg_1, 64, 80, o);
    }
    var tmp = $this;
    var tmp_0 = $this.ng_1;
    var tmp_1;
    if (p.v11() > 0.8) {
      // Inline function 'kotlin.math.sin' call
      var x_0 = $this.ve_1 * 5.0;
      tmp_1 = 0.55 + 0.45 * Math.sin(x_0);
    } else {
      tmp_1 = 0.0;
    }
    tmp.ng_1 = tmp_0 + (tmp_1 - $this.ng_1) * 0.1;
    var inductionVariable_2 = 0;
    if (inductionVariable_2 < 3)
      $l$loop: do {
        var i_0 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        var n = p.oi_1.jk_1[i_0];
        if (n < 0 || !p.wi_1.o(i_0).u10_1)
          continue $l$loop;
        var l = get_LOADS().o(n);
        var rgb = get_PAINT()[p.oi_1.kk_1[i_0]];
        var here = p.bj_1 === i_0;
        var u = here ? smooth(p.ej_1) : 0.0;
        var k = 0.56 + (1 - 0.56) * u;
        var out = 4.2 + (0.5 - 4.2) * u;
        var w = imul(l.x11_1, 8);
        var t = imul(l.y11_1, 8);
        var mx = here ? p.cj_1 + w / 2.0 : p.a12(i_0);
        var tmp_2;
        if (here) {
          tmp_2 = p.dj_1 + t / 2.0;
        } else {
          var tmp_3 = p.b12(i_0);
          // Inline function 'kotlin.math.sin' call
          var x_1 = $this.ve_1 * 2.4 + i_0;
          tmp_2 = tmp_3 + Math.sin(x_1) * 0.35;
        }
        var my = tmp_2;
        var _iterator__ex2g4s = l.w11_1.g();
        while (_iterator__ex2g4s.h()) {
          var _destruct__k2r9zo = _iterator__ex2g4s.i();
          var bx = _destruct__k2r9zo.s9();
          var by = _destruct__k2r9zo.t9();
          var sx = mx + ((bx + 0.5) * 8 - w / 2.0) * k + 0.7;
          var sy = my + ((by + 0.5) * 8 - t / 2.0) * k - 1.1 - 2.4 * u;
          _get_parts__cy9fyn($this).zv(p.c12(sx), p.d12(sy) + 0.1 * p.qi_1, p.e12(sy) + 0.1 * p.pi_1, k * 8 * p.ri_1 / 2 + 0.2, 0.2, 0.13, 0.08, 0.26, 0.0, 10.0, 0.0, 0.0);
        }
        var _iterator__ex2g4s_0 = l.w11_1.g();
        while (_iterator__ex2g4s_0.h()) {
          var _destruct__k2r9zo_0 = _iterator__ex2g4s_0.i();
          var bx_0 = _destruct__k2r9zo_0.s9();
          var by_0 = _destruct__k2r9zo_0.t9();
          _get_parts__cy9fyn($this).zv(p.c12(mx + ((bx_0 + 0.5) * 8 - w / 2.0) * k), p.d12(my + ((by_0 + 0.5) * 8 - t / 2.0) * k) + out * p.qi_1, p.e12(my + ((by_0 + 0.5) * 8 - t / 2.0) * k) + out * p.pi_1, k * 8 * p.ri_1 / 2 + 0.17 - 0.07 * u, 1.0, 1.0, 1.0, 1.0, 0.0, 10.0, 0.0, 0.0);
        }
        var _iterator__ex2g4s_1 = l.w11_1.g();
        while (_iterator__ex2g4s_1.h()) {
          var _destruct__k2r9zo_1 = _iterator__ex2g4s_1.i();
          var bx_1 = _destruct__k2r9zo_1.s9();
          var by_1 = _destruct__k2r9zo_1.t9();
          block($this, p, mx + ((bx_1 + 0.5) * 8 - w / 2.0) * k, my + ((by_1 + 0.5) * 8 - t / 2.0) * k, out, k * 8 * p.ri_1 / 2, rgb, 1.0, imul(bx_1, 3) + by_1 | 0);
        }
      }
       while (inductionVariable_2 < 3);
    var a = p.f12();
    if (a >= 0) {
      ghost($this, p, p.bj_1, a, 0.46);
    } else if (p.lj_1 >= 0 && p.bj_1 < 0 && p.oi_1.jk_1[p.lj_1] >= 0) {
      var l_0 = get_LOADS().o(p.oi_1.jk_1[p.lj_1]);
      // Inline function 'kotlin.math.max' call
      var b = p.oi_1.gk_1.g12(l_0, p.mj_1);
      var y_0 = Math.max(0, b);
      var t_0 = $this.ve_1 * 0.55 % 1.0;
      var u_0 = smooth(coerceIn_0((t_0 - 0.14) / 0.5, 0.0, 1.0));
      var gx = p.a12(p.lj_1) + (p.mj_1 + imul(l_0.x11_1, 8) / 2.0 - p.a12(p.lj_1)) * u_0;
      var gy = p.b12(p.lj_1) + (y_0 + imul(l_0.y11_1, 8) / 2.0 - p.b12(p.lj_1)) * u_0;
      var tmp_4 = p.lj_1;
      var tmp_5 = p.mj_1;
      // Inline function 'kotlin.math.sin' call
      var x_2 = $this.ve_1 * 5.0;
      var tmp$ret$3 = Math.sin(x_2);
      ghost($this, p, tmp_4, tmp_5, 0.66 + 0.16 * tmp$ret$3);
      hand_0($this, p.c12(gx) + 0.2, p.d12(gy) + 2.0 * p.qi_1, p.e12(gy) + 2.0 * p.pi_1);
    }
  }
  function ghost($this, p, bay, x, alpha) {
    var l = get_LOADS().o(p.oi_1.jk_1[bay]);
    var y = p.oi_1.gk_1.g12(l, x);
    if (y >= 0) {
      var _iterator__ex2g4s = l.w11_1.g();
      while (_iterator__ex2g4s.h()) {
        var _destruct__k2r9zo = _iterator__ex2g4s.i();
        var bx = _destruct__k2r9zo.s9();
        var by = _destruct__k2r9zo.t9();
        block($this, p, x + (bx + 0.5) * 8, y + (by + 0.5) * 8, 0.25, 8 * p.ri_1 / 2, get_PAINT()[p.oi_1.kk_1[bay]], alpha, imul(bx, 3) + by | 0);
      }
    }
  }
  function block($this, p, x, y, out, half, rgb, alpha, seed) {
    return _get_parts__cy9fyn($this).zv(p.c12(x), p.d12(y) + out * p.qi_1, p.e12(y) + out * p.pi_1, half, red(rgb), green(rgb), blue(rgb), alpha, 0.0, 9.0, seed * 0.37, 0.0);
  }
  function grains($this, p) {
    var g = p.h12();
    if (g.s12_1 === 0)
      return Unit_instance;
    var set = ensureNotNull($this.kf_1);
    var inductionVariable = 0;
    if (inductionVariable < 1400)
      $l$loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var t = g.o12_1[i];
        if (t < 0.0)
          continue $l$loop;
        var c = p.zk().o(g.i12_1[i]);
        var bin = set.pz(c.uz_1.s1_1);
        var n = (bin.length - 2 | 0) / 3 | 0;
        var q = coerceAtMost(numberToInt(g.n12_1[i] * n), n - 1 | 0);
        var v = g.n12_1[i] * n - q;
        var tx = c.wz_1 + (g.m12_1[i] * 2 - 1) * bin[2 + imul(q, 3) | 0] * 0.72;
        var tz = c.yz_1 + bin[3 + imul(q, 3) | 0] + (bin[4 + imul(q, 3) | 0] - bin[3 + imul(q, 3) | 0]) * (0.12 + 0.76 * v);
        var ty = c.xz_1 + bin[0] + bin[1] * c.d10_1 * 0.8;
        var gx = tx + (g.m12_1[i] - 0.5) * 0.5;
        var rgb = get_PAINT()[g.q12_1[i]];
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 2)
          $l$loop_0: do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var u = t - j * 0.034;
            if (u < 0.0)
              break $l$loop_0;
            var e = part($this, g.r12_1[i] * 7.31 + j * 0.618);
            var o = part($this, g.m12_1[i] * 5.17 + j * 0.755);
            // Inline function 'kotlin.math.min' call
            var b = u / g.p12_1[i];
            var tmp$ret$0 = Math.min(1.0, b);
            var a = smooth(tmp$ret$0);
            var b_0 = coerceIn_0((u - g.p12_1[i]) / 0.3, 0.0, 1.0);
            // Inline function 'kotlin.math.min' call
            var b_1 = u / 0.09;
            var over = Math.min(1.0, b_1);
            var x = g.j12_1[i] + (gx - g.j12_1[i]) * a + (e - 0.5) * 0.34;
            var y = g.k12_1[i] + 0.2 * over;
            var z = g.l12_1[i] + 0.34 * over + (o - 0.5) * 0.3;
            if (b_0 > 0.0) {
              x = x + (tx - gx) * b_0;
              y = y + ((ty - y) * b_0 * b_0 + 0.5 * 4 * b_0 * (1 - b_0));
              z = z + (tz - z) * b_0;
            }
            var k = 0.8 + 0.34 * e;
            var tmp = _get_parts__cy9fyn($this);
            var tmp_0 = x;
            var tmp_1 = y;
            var tmp_2 = z;
            var tmp_3 = 0.062 + 0.05 * o;
            // Inline function 'kotlin.math.min' call
            var b_2 = red(rgb) * k;
            var tmp_4 = Math.min(1.0, b_2);
            // Inline function 'kotlin.math.min' call
            var b_3 = green(rgb) * k;
            var tmp_5 = Math.min(1.0, b_3);
            // Inline function 'kotlin.math.min' call
            var b_4 = blue(rgb) * k;
            var tmp$ret$4 = Math.min(1.0, b_4);
            tmp.zv(tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, tmp$ret$4, 1.0, 0.0, 8.0, e, 0.0);
          }
           while (inductionVariable_0 <= 2);
      }
       while (inductionVariable < 1400);
  }
  function part($this, x) {
    // Inline function 'kotlin.math.floor' call
    return x - Math.floor(x);
  }
  function air($this, p) {
    var f = p.qz();
    var x0 = f[0] - 5.0;
    var wide = f[2] - f[0] + 10.0;
    var z0 = f[1] + 6.0;
    var deep = f[3] - f[1];
    switch ($this.zd_1.ks_1) {
      case 3:
        var inductionVariable = 0;
        if (inductionVariable < 90)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var a = part($this, i * 0.618034);
            var b = part($this, i * 0.754878);
            var c = part($this, i * 0.56984);
            var t = part($this, b + $this.ve_1 * (0.11 + 0.06 * a));
            var tmp = _get_parts__cy9fyn($this);
            var tmp_0 = x0 + part($this, a + $this.ve_1 * 0.008) * wide;
            // Inline function 'kotlin.math.sin' call
            var x = $this.ve_1 * 0.9 + i;
            var tmp_1 = tmp_0 + 0.5 * Math.sin(x);
            var tmp_2 = 8.0 * (1 - t);
            var tmp_3 = z0 + c * deep;
            var tmp_4 = 0.055 + 0.05 * b;
            // Inline function 'kotlin.math.min' call
            var b_0 = 8 * t;
            var tmp_5 = 0.92 * Math.min(1.0, b_0);
            // Inline function 'kotlin.math.min' call
            var b_1 = 8 * (1 - t);
            var tmp$ret$2 = Math.min(1.0, b_1);
            tmp.zv(tmp_1, tmp_2, tmp_3, tmp_4, 1.0, 1.0, 1.0, tmp_5 * tmp$ret$2, 0.0, 5.0);
          }
           while (inductionVariable < 90);
        break;
      case 0:
      case 2:
        var leaf = $this.zd_1.ks_1 === 0 ? Companion_getInstance_16().a13_1 : Companion_getInstance_16().b13_1;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 22)
          do {
            var i_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var a_0 = part($this, i_0 * 0.618034);
            var b_2 = part($this, i_0 * 0.754878);
            var c_0 = part($this, i_0 * 0.56984);
            var t_0 = part($this, b_2 + $this.ve_1 * (0.055 + 0.035 * a_0));
            var rgb = leaf[i_0 % leaf.length | 0];
            var tmp_6 = _get_parts__cy9fyn($this);
            var tmp_7 = x0 + part($this, a_0 + $this.ve_1 * 0.012) * wide;
            // Inline function 'kotlin.math.sin' call
            var x_0 = $this.ve_1 * 0.8 + i_0 * 1.9;
            var tmp_8 = tmp_7 + 1.1 * Math.sin(x_0);
            var tmp_9 = 7.0 * (1 - t_0);
            var tmp_10 = z0 + c_0 * deep;
            var tmp_11 = ($this.zd_1.ks_1 === 0 ? 0.13 : 0.19) + 0.05 * b_2;
            var tmp_12 = red(rgb);
            var tmp_13 = green(rgb);
            var tmp_14 = blue(rgb);
            // Inline function 'kotlin.math.min' call
            var b_3 = 8 * t_0;
            var tmp_15 = 0.95 * Math.min(1.0, b_3);
            // Inline function 'kotlin.math.min' call
            var b_4 = 8 * (1 - t_0);
            var tmp$ret$5 = Math.min(1.0, b_4);
            tmp_6.zv(tmp_8, tmp_9, tmp_10, tmp_11, tmp_12, tmp_13, tmp_14, tmp_15 * tmp$ret$5, $this.ve_1 * (0.5 + a_0) + i_0, 7.0, 0.0, $this.ve_1 * (1.2 + b_2) + i_0);
          }
           while (inductionVariable_0 < 22);
        break;
    }
    if ($this.zd_1.ns_1 > 0.0 && !($this.zd_1.ks_1 === 3)) {
      var inductionVariable_1 = 0;
      if (inductionVariable_1 < 26)
        do {
          var i_1 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var a_1 = part($this, i_1 * 0.618034);
          var c_1 = part($this, i_1 * 0.56984);
          var side = (i_1 % 2 | 0) === 0 ? -1.0 : 1.0;
          var tmp_16 = (f[0] + f[2]) / 2 + side * ((f[2] - f[0]) * 0.36 + a_1 * 5.0);
          // Inline function 'kotlin.math.sin' call
          var x_1 = $this.ve_1 * 0.5 + i_1 * 1.7;
          var x_2 = tmp_16 + 0.8 * Math.sin(x_1);
          var z = (i_1 % 3 | 0) === 0 ? f[3] + a_1 * 5.0 : z0 + c_1 * deep;
          // Inline function 'kotlin.math.sin' call
          var x_3 = $this.ve_1 * 1.6 + i_1 * 2.4;
          var k = 0.5 + 0.5 * Math.sin(x_3);
          var tmp_17 = _get_parts__cy9fyn($this);
          // Inline function 'kotlin.math.sin' call
          var x_4 = $this.ve_1 * 0.7 + i_1;
          var tmp_18 = 0.8 + 0.5 * Math.sin(x_4);
          // Inline function 'kotlin.math.cos' call
          var x_5 = $this.ve_1 * 0.43 + i_1;
          var tmp$ret$9 = Math.cos(x_5);
          tmp_17.zv(x_2, tmp_18, z + 0.6 * tmp$ret$9, 0.17, 0.92, 1.0, 0.5, 0.85 * k * k * $this.zd_1.ns_1, 0.0, 5.0);
        }
         while (inductionVariable_1 < 26);
    }
  }
  function hand_0($this, x, y, z) {
    // Inline function 'kotlin.math.sin' call
    var x_0 = $this.ve_1 * 4.2;
    // Inline function 'kotlin.math.abs' call
    var x_1 = Math.sin(x_0);
    var b = Math.abs(x_1);
    Glyphs_instance.rw(_get_signs__bexdc5($this), 17, x, y, z, 0.8, VOID, VOID, 0.35 + b * 0.22, -0.75 - b * 0.4);
  }
  function ties($this, p) {
    var _iterator__ex2g4s = p.pc_1.g();
    $l$loop_1: while (_iterator__ex2g4s.h()) {
      var c = _iterator__ex2g4s.i();
      if (!c.u10_1 || !p.al(c.tz_1).equals(State_LOT_getInstance()))
        continue $l$loop_1;
      var rgb = Companion_getInstance_16().z12_1[c.d11_1 % Companion_getInstance_16().z12_1.length | 0];
      if (c.a11_1) {
        Glyphs_instance.rw(_get_signs__bexdc5($this), 13, c.wz_1, 1.5, c.yz_1, 0.74, rgb);
      } else if (c.b11_1) {
        var tmp = Glyphs_instance;
        var tmp_0 = _get_signs__bexdc5($this);
        var tmp_1 = c.wz_1;
        var tmp_2 = c.yz_1;
        // Inline function 'kotlin.math.sin' call
        var x = $this.ve_1 * 3.0;
        var tmp$ret$0 = Math.sin(x);
        tmp.rw(tmp_0, 19, tmp_1, 1.5, tmp_2, 0.7 + 0.05 * tmp$ret$0, rgb);
      }
      var tmp_3;
      if (c.c11_1 > c.tz_1) {
        tmp_3 = p.pc_1.o(c.c11_1);
      } else {
        continue $l$loop_1;
      }
      var o = tmp_3;
      if (!o.u10_1)
        continue $l$loop_1;
      var dx = o.wz_1 - c.wz_1;
      var dz = o.yz_1 - c.yz_1;
      // Inline function 'kotlin.math.sqrt' call
      var x_0 = dx * dx + dz * dz;
      var d = Math.sqrt(x_0);
      // Inline function 'kotlin.math.max' call
      var b = numberToInt(d / 0.4);
      var n = Math.max(2, b);
      var inductionVariable = 0;
      if (inductionVariable <= n)
        do {
          var k = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var u = 0.1 + 0.8 * k / n;
          var tmp_4 = Glyphs_instance;
          var tmp_5 = _get_signs__bexdc5($this);
          var tmp_6 = c.wz_1 + dx * u;
          var tmp_7 = 0.5 * 4 * u * (1 - u);
          // Inline function 'kotlin.math.min' call
          var b_0 = d / 4.0;
          var tmp$ret$3 = Math.min(1.0, b_0);
          tmp_4.rw(tmp_5, 20, tmp_6, 1.5 - tmp_7 * tmp$ret$3, c.yz_1 + dz * u, k === 0 || k === n ? 0.36 : 0.27, (k % 2 | 0) === 0 ? 16777215 : 14016242);
        }
         while (!(k === n));
    }
  }
  function lotSigns($this, p, pulse) {
    p.c13(Scene$lotSigns$lambda(p, $this));
    var _iterator__ex2g4s = p.lc_1.dc_1.g();
    while (_iterator__ex2g4s.h()) {
      var d = _iterator__ex2g4s.i();
      var n = 0;
      var inductionVariable = d.g13_1;
      var last = d.g13_1 + d.h13_1 | 0;
      if (inductionVariable < last)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (p.al(i).equals(State_LOT_getInstance()) && !p.pc_1.o(i).u10_1) {
            n = n + 1 | 0;
          }
        }
         while (inductionVariable < last);
      _get_depot__ikn3z7($this).zv(d.d13_1, 0.0, d.e13_1, d.f13_1, 0.82);
      _get_blobs__jewp9h($this).zv(d.d13_1, 0.0, d.e13_1, d.f13_1, 0.85, 0.85, 0.7);
      Glyphs_instance.rw(_get_signs__bexdc5($this), 12, d.d13_1, 1.45, d.e13_1, 0.5, n > 0 ? 16763196 : 10134461);
      Glyphs_instance.tw(_get_signs__bexdc5($this), n, d.d13_1, 1.45, d.e13_1, 0.4);
    }
    var vip = p.yc_1[0] < 0;
    if (vip) {
      Glyphs_instance.rw(_get_signs__bexdc5($this), 16, Yard_instance.ku(0), 0.03, -5.25 + 0.25, 0.82, 16774340, VOID, VOID, VOID, true);
    }
    var inductionVariable_0 = p.zc_1 + 1 | 0;
    if (inductionVariable_0 <= 7)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var x = Yard_instance.ku(i_0);
        if (i_0 === (p.zc_1 + 1 | 0)) {
          var s = 1 + 0.06 * pulse;
          Glyphs_instance.rw(_get_signs__bexdc5($this), 11, x, 0.05, -5.25 + ($this.ge_1 ? -0.4 : 0.25), 0.72 * s, 10219660);
          if ($this.ge_1) {
            Glyphs_instance.rw(_get_signs__bexdc5($this), 14, x, 0.05, -5.25 + 1.1, 0.55 * s);
          }
        } else {
          Glyphs_instance.rw(_get_signs__bexdc5($this), 13, x, 0.05, -5.25 + 0.25, 0.56, 13094630);
        }
      }
       while (inductionVariable_0 <= 7);
    var f = p.i13();
    if (f >= 0) {
      var c = p.pc_1.o(f);
      var t = p.j13(f);
      var drop = smooth(t / 0.18);
      var away = smooth((t - 0.92) / 0.3);
      var hy = c.xz_1 + 3.6 + (1 - drop) * 9.0 + away * 9.0;
      _get_heli__d7jwi9($this).zv(c.wz_1, hy, c.yz_1, c.zz_1 * 0.25 + 0.35, 1.02, 0.12, 0.0);
      _get_rotor__bsfwmh($this).zv(c.wz_1, hy + 1.05, c.yz_1, $this.ve_1 * 34.0, 1.02);
    }
    var tmp;
    var containsUpper = p.pc_1.j() - 1 | 0;
    var containsArg = $this.re_1;
    if (0 <= containsArg ? containsArg <= containsUpper : false) {
      tmp = p.al($this.re_1).equals(State_LOT_getInstance());
    } else {
      tmp = false;
    }
    if (tmp) {
      var c_0 = p.pc_1.o($this.re_1);
      hand_0($this, c_0.wz_1, 1.4, c_0.yz_1);
    }
  }
  function send($this) {
    var n = 0;
    var indexedObject = _get_fixed__hk7spv($this);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var b = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      n = n + imul(b.gt_1, 16) | 0;
    }
    var indexedObject_0 = ensureNotNull($this.kf_1).nz_1;
    var inductionVariable_0 = 0;
    var last_0 = indexedObject_0.length;
    while (inductionVariable_0 < last_0) {
      var b_0 = indexedObject_0[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      n = n + imul(b_0.gt_1, 16) | 0;
    }
    if (n > $this.ze_1.length)
      $this.ze_1 = new Float32Array(imul(n, 3) / 2 | 0);
    var o = {_v: 0};
    var indexedObject_1 = _get_fixed__hk7spv($this);
    var inductionVariable_1 = 0;
    var last_1 = indexedObject_1.length;
    while (inductionVariable_1 < last_1) {
      var b_1 = indexedObject_1[inductionVariable_1];
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      send$put(o, $this, b_1);
    }
    var indexedObject_2 = ensureNotNull($this.kf_1).nz_1;
    var inductionVariable_2 = 0;
    var last_2 = indexedObject_2.length;
    while (inductionVariable_2 < last_2) {
      var b_2 = indexedObject_2[inductionVariable_2];
      inductionVariable_2 = inductionVariable_2 + 1 | 0;
      send$put(o, $this, b_2);
    }
    $this.vd_1.fx($this.ze_1, n);
  }
  function draw($this, b, s) {
    s = s === VOID ? b.dt_1 : s;
    if (b.gt_1 > 0 && !(s == null)) {
      $this.vd_1.gx(s.cy_1, s.by_1, b.ht_1, b.gt_1);
    }
  }
  function squares($this, b) {
    if (b.gt_1 > 0) {
      $this.vd_1.hx($this.ye_1, b.ht_1, b.gt_1);
    }
  }
  function light($this, p) {
    $this.vd_1.xw(p.mq('uVP'), $this.rg_1);
    $this.vd_1.xw(p.mq('uSunVP'), $this.ug_1);
    $this.vd_1.zw(p.mq('uEye'), $this.bh_1[0], $this.bh_1[1], $this.bh_1[2]);
    $this.vd_1.zw(p.mq('uL'), $this.ch_1[0], $this.ch_1[1], $this.ch_1[2]);
    $this.vd_1.zw(p.mq('uSunC'), red(_get_look__d9xj0s($this).rs_1) * 1.02, green(_get_look__d9xj0s($this).rs_1) * 1.02, blue(_get_look__d9xj0s($this).rs_1) * 1.02);
    $this.vd_1.zw(p.mq('uSky'), red(_get_look__d9xj0s($this).qs_1) * 0.72, green(_get_look__d9xj0s($this).qs_1) * 0.72, blue(_get_look__d9xj0s($this).qs_1) * 0.72);
    $this.vd_1.zw(p.mq('uEarth'), red(_get_look__d9xj0s($this).ss_1) * 0.62, green(_get_look__d9xj0s($this).ss_1) * 0.62, blue(_get_look__d9xj0s($this).ss_1) * 0.62);
    $this.vd_1.ax(p.mq('uTexel'), 1.3 / $this.og_1, 1.3 / $this.og_1, 9.0E-4, 0.0);
    $this.vd_1.bx(p.mq('uShadow'), 0);
    $this.vd_1.yw(p.mq('uAlpha'), 1.0);
    tint($this, p);
  }
  function tint($this, p) {
    return $this.vd_1.zw(p.mq('uTint'), red(_get_look__d9xj0s($this).ps_1), green(_get_look__d9xj0s($this).ps_1), blue(_get_look__d9xj0s($this).ps_1));
  }
  function lay($this, p, b, file, wide) {
    wide = wide === VOID ? 0.0 : wide;
    if (b.gt_1 === 0)
      return Unit_instance;
    $this.vd_1.bx(p.mq('uTex'), 1);
    $this.vd_1.sx(getValue($this.dg_1, file), 1);
    if (wide > 0.0) {
      $this.vd_1.yw(p.mq('uWide'), wide);
    }
    squares($this, b);
  }
  function draw_0($this, p) {
    var set = ensureNotNull($this.kf_1);
    var f = p.qz();
    var mx = (f[0] + f[2]) / 2;
    var top = -7.5 - 2.0;
    var mz = (top + f[3]) / 2;
    var reach = (f[3] - top) * 0.5 + 3.5;
    var tmp0 = (f[2] - f[0]) * 0.5 + 5.0;
    var tmp = $this.xg_1;
    // Inline function 'kotlin.math.tan' call
    var x = 21.0 * 0.017453292 / 2;
    // Inline function 'kotlin.math.min' call
    var b = tmp * Math.tan(x) * $this.te_1 / $this.ue_1 + 3.0;
    // Inline function 'kotlin.math.max' call
    var b_0 = Math.min(25.0, b);
    var wide = Math.max(tmp0, b_0);
    M4_instance.gy($this.sg_1, mx + $this.ch_1[0] * 40, $this.ch_1[1] * 40, mz + $this.ch_1[2] * 40, mx, 0.0, mz, 0.0, 0.0, -1.0);
    M4_instance.iy($this.tg_1, -wide, wide, -reach, reach, 5.0, 85.0);
    M4_instance.fy($this.ug_1, $this.tg_1, $this.sg_1);
    $this.vd_1.jx();
    $this.vd_1.lx(true, true, Blend_NONE_getInstance(), Cull_FRONT_getInstance());
    _get_cast__d4qj1o($this).xx();
    $this.vd_1.xw(_get_cast__d4qj1o($this).mq('uSunVP'), $this.ug_1);
    var indexedObject = _get_opaque__gufa4q($this);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var b_1 = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      draw($this, b_1, b_1.et_1);
    }
    var indexedObject_0 = set.hz_1;
    var inductionVariable_0 = 0;
    var last_0 = indexedObject_0.length;
    while (inductionVariable_0 < last_0) {
      var b_2 = indexedObject_0[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      draw($this, b_2, b_2.et_1);
    }
    var s = $this.be_1.nv_1;
    var tmp_0 = $this.vg_1;
    // Inline function 'kotlin.math.sin' call
    var x_0 = $this.ve_1 * 71.0;
    var tmp_1 = tmp_0 + s * Math.sin(x_0);
    var tmp_2 = $this.wg_1;
    // Inline function 'kotlin.math.cos' call
    var x_1 = $this.ve_1 * 57.0;
    var tmp$ret$4 = Math.cos(x_1);
    place($this, tmp_1, tmp_2 + s * tmp$ret$4, $this.xg_1);
    var sr = red(_get_look__d9xj0s($this).ts_1);
    var sg = green(_get_look__d9xj0s($this).ts_1);
    var sb = blue(_get_look__d9xj0s($this).ts_1);
    $this.vd_1.kx($this.te_1, $this.ue_1, sr, sg, sb);
    $this.vd_1.mx();
    var now = $this.zd_1.ys();
    var k = _get_look__d9xj0s($this).os_1;
    $this.vd_1.lx(false, false, Blend_ALPHA_getInstance(), Cull_NONE_getInstance());
    _get_wave__dfqgs2($this).xx();
    $this.vd_1.xw(_get_wave__dfqgs2($this).mq('uVP'), $this.rg_1);
    $this.vd_1.zw(_get_wave__dfqgs2($this).mq('uFloor'), red(k), green(k), blue(k));
    $this.vd_1.yw(_get_wave__dfqgs2($this).mq('uTime'), $this.ve_1 % 600.0);
    lay($this, _get_wave__dfqgs2($this), _get_sea__e6gkki($this), now.o(3), 1.78);
    lay($this, _get_wave__dfqgs2($this), _get_isle__d8cmtk($this), now.o(2), 1.0);
    _get_sand__ddj4g7($this).xx();
    $this.vd_1.xw(_get_sand__ddj4g7($this).mq('uVP'), $this.rg_1);
    tint($this, _get_sand__ddj4g7($this));
    $this.vd_1.zw(_get_sand__ddj4g7($this).mq('uTray'), red(_get_look__d9xj0s($this).us_1), green(_get_look__d9xj0s($this).us_1), blue(_get_look__d9xj0s($this).us_1));
    $this.vd_1.yw(_get_sand__ddj4g7($this).mq('uFlip'), $this.jg_1 ? 1.0 : 0.0);
    $this.vd_1.bx(_get_sand__ddj4g7($this).mq('uCells'), 1);
    $this.vd_1.sx($this.eg_1, 1);
    $this.vd_1.bx(_get_sand__ddj4g7($this).mq('uPic'), 2);
    if ($this.hg_1 >= 0) {
      $this.vd_1.sx($this.hg_1, 2);
    }
    if (!(p instanceof DropPlay)) {
      squares($this, _get_pane__dbvqoz($this));
    } else {
      _get_hollow__f6bu9w($this).xx();
      $this.vd_1.xw(_get_hollow__f6bu9w($this).mq('uVP'), $this.rg_1);
      tint($this, _get_hollow__f6bu9w($this));
      $this.vd_1.zw(_get_hollow__f6bu9w($this).mq('uTray'), red(_get_look__d9xj0s($this).us_1), green(_get_look__d9xj0s($this).us_1), blue(_get_look__d9xj0s($this).us_1));
      var tmp_3 = _get_hollow__f6bu9w($this).mq('uGlow');
      // Inline function 'kotlin.math.min' call
      var b_3 = p.rj_1;
      // Inline function 'kotlin.math.sin' call
      var x_2 = Math.min(1.0, b_3) * 9.4;
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.math.abs' call
      var x_3 = Math.sin(x_2);
      var tmp$ret$7 = 0.55 + 0.45 * Math.abs(x_3);
      $this.vd_1.yw(tmp_3, tmp$ret$7);
      $this.vd_1.yw(_get_hollow__f6bu9w($this).mq('uHigh'), coerceIn_0($this.ng_1, 0.0, 1.0));
      var a = p.f12();
      if (a >= 0) {
        var rgb = get_PAINT()[p.oi_1.kk_1[p.bj_1]];
        $this.vd_1.ax(_get_hollow__f6bu9w($this).mq('uAim'), a, a + get_LOADS().o(p.oi_1.jk_1[p.bj_1]).x11_1 * 8, p.dj_1, 1.0);
        $this.vd_1.zw(_get_hollow__f6bu9w($this).mq('uAimC'), red(rgb), green(rgb), blue(rgb));
      } else {
        $this.vd_1.ax(_get_hollow__f6bu9w($this).mq('uAim'), 0.0, 0.0, 0.0, 0.0);
      }
      $this.vd_1.bx(_get_hollow__f6bu9w($this).mq('uCells'), 1);
      $this.vd_1.sx($this.lg_1, 1);
      squares($this, _get_pane__dbvqoz($this));
    }
    _get_floor__hipy2j($this).xx();
    $this.vd_1.xw(_get_floor__hipy2j($this).mq('uVP'), $this.rg_1);
    $this.vd_1.xw(_get_floor__hipy2j($this).mq('uSunVP'), $this.ug_1);
    $this.vd_1.zw(_get_floor__hipy2j($this).mq('uFloor'), red(k), green(k), blue(k));
    $this.vd_1.yw(_get_floor__hipy2j($this).mq('uDark'), 0.6 + 0.16 * $this.zd_1.ns_1);
    $this.vd_1.ax(_get_floor__hipy2j($this).mq('uTexel'), 1.3 / $this.og_1, 1.3 / $this.og_1, 9.0E-4, 0.0);
    $this.vd_1.bx(_get_floor__hipy2j($this).mq('uShadow'), 0);
    lay($this, _get_floor__hipy2j($this), _get_beach__jj06r6($this), now.o(1));
    lay($this, _get_floor__hipy2j($this), _get_lot__e6cbj4($this), now.o(0));
    lay($this, _get_floor__hipy2j($this), _get_bays__d46uvm($this), now.o(4));
    if (now.j() > 5) {
      lay($this, _get_floor__hipy2j($this), _get_fest__d6ggrv($this), now.o(5));
    }
    $this.vd_1.lx(false, false, Blend_ALPHA_getInstance(), Cull_NONE_getInstance());
    _get_blob__d4dnwu($this).xx();
    $this.vd_1.xw(_get_blob__d4dnwu($this).mq('uVP'), $this.rg_1);
    squares($this, _get_blobs__jewp9h($this));
    var rx = $this.pg_1[0];
    var ry = $this.pg_1[4];
    var rz = $this.pg_1[8];
    var ux = $this.pg_1[1];
    var uy = $this.pg_1[5];
    var uz = $this.pg_1[9];
    if (_get_pools__cqmejq($this).gt_1 > 0) {
      _get_part__dbvu0o($this).xx();
      $this.vd_1.xw(_get_part__dbvu0o($this).mq('uVP'), $this.rg_1);
      $this.vd_1.zw(_get_part__dbvu0o($this).mq('uRight'), rx, ry, rz);
      $this.vd_1.zw(_get_part__dbvu0o($this).mq('uUp'), ux, uy, uz);
      $this.vd_1.zw(_get_part__dbvu0o($this).mq('uLv'), -0.55, 0.75, 0.36);
      squares($this, _get_pools__cqmejq($this));
    }
    $this.vd_1.lx(true, true, Blend_NONE_getInstance(), Cull_BACK_getInstance());
    _get_body__d4fd9l($this).xx();
    light($this, _get_body__d4fd9l($this));
    var indexedObject_1 = _get_opaque__gufa4q($this);
    var inductionVariable_1 = 0;
    var last_1 = indexedObject_1.length;
    while (inductionVariable_1 < last_1) {
      var b_4 = indexedObject_1[inductionVariable_1];
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      if (!(b_4 === _get_rotor__bsfwmh($this))) {
        draw($this, b_4);
      }
    }
    $this.vd_1.lx(true, true, Blend_NONE_getInstance(), Cull_BACK_getInstance());
    _get_skin__ddpeum($this).xx();
    light($this, _get_skin__ddpeum($this));
    $this.vd_1.bx(_get_skin__ddpeum($this).mq('uSkin'), 1);
    $this.vd_1.sx(set.mz_1, 1);
    var indexedObject_2 = set.hz_1;
    var inductionVariable_2 = 0;
    var last_2 = indexedObject_2.length;
    while (inductionVariable_2 < last_2) {
      var b_5 = indexedObject_2[inductionVariable_2];
      inductionVariable_2 = inductionVariable_2 + 1 | 0;
      draw($this, b_5);
    }
    _get_heap__d7join($this).xx();
    light($this, _get_heap__d7join($this));
    var indexedObject_3 = set.jz_1;
    var inductionVariable_3 = 0;
    var last_3 = indexedObject_3.length;
    while (inductionVariable_3 < last_3) {
      var b_6 = indexedObject_3[inductionVariable_3];
      inductionVariable_3 = inductionVariable_3 + 1 | 0;
      draw($this, b_6);
    }
    _get_body__d4fd9l($this).xx();
    $this.vd_1.lx(true, true, Blend_NONE_getInstance(), Cull_FRONT_getInstance());
    var indexedObject_4 = set.iz_1;
    var inductionVariable_4 = 0;
    var last_4 = indexedObject_4.length;
    while (inductionVariable_4 < last_4) {
      var b_7 = indexedObject_4[inductionVariable_4];
      inductionVariable_4 = inductionVariable_4 + 1 | 0;
      draw($this, b_7);
    }
    $this.vd_1.lx(true, true, Blend_NONE_getInstance(), Cull_NONE_getInstance());
    draw($this, _get_rotor__bsfwmh($this));
    // Inline function 'kotlin.collections.isEmpty' call
    if (set.lz_1.length === 0) {
      draw($this, _get_arrow__jsldeg($this));
    }
    $this.vd_1.lx(true, true, Blend_ALPHA_getInstance(), Cull_BACK_getInstance());
    // Inline function 'kotlin.collections.isNotEmpty' call
    // Inline function 'kotlin.collections.isEmpty' call
    if (!(set.lz_1.length === 0)) {
      $this.vd_1.yw(_get_body__d4fd9l($this).mq('uAlpha'), 0.3);
      var indexedObject_5 = set.lz_1;
      var inductionVariable_5 = 0;
      var last_5 = indexedObject_5.length;
      while (inductionVariable_5 < last_5) {
        var b_8 = indexedObject_5[inductionVariable_5];
        inductionVariable_5 = inductionVariable_5 + 1 | 0;
        draw($this, b_8);
      }
    }
    $this.vd_1.yw(_get_body__d4fd9l($this).mq('uAlpha'), 1.0);
    // Inline function 'kotlin.collections.isNotEmpty' call
    // Inline function 'kotlin.collections.isEmpty' call
    if (!(set.lz_1.length === 0)) {
      $this.vd_1.lx(true, true, Blend_NONE_getInstance(), Cull_NONE_getInstance());
      draw($this, _get_arrow__jsldeg($this));
      $this.vd_1.lx(true, true, Blend_ALPHA_getInstance(), Cull_BACK_getInstance());
    }
    $this.vd_1.yw(_get_body__d4fd9l($this).mq('uAlpha'), 0.58);
    var indexedObject_6 = set.kz_1;
    var inductionVariable_6 = 0;
    var last_6 = indexedObject_6.length;
    while (inductionVariable_6 < last_6) {
      var b_9 = indexedObject_6[inductionVariable_6];
      inductionVariable_6 = inductionVariable_6 + 1 | 0;
      draw($this, b_9);
    }
    $this.vd_1.lx(true, false, Blend_ALPHA_getInstance(), Cull_NONE_getInstance());
    _get_part__dbvu0o($this).xx();
    $this.vd_1.xw(_get_part__dbvu0o($this).mq('uVP'), $this.rg_1);
    $this.vd_1.zw(_get_part__dbvu0o($this).mq('uRight'), rx, ry, rz);
    $this.vd_1.zw(_get_part__dbvu0o($this).mq('uUp'), ux, uy, uz);
    $this.vd_1.zw(_get_part__dbvu0o($this).mq('uLv'), -0.55, 0.75, 0.36);
    squares($this, _get_parts__cy9fyn($this));
    $this.vd_1.lx(false, false, Blend_PREMULTIPLIED_getInstance(), Cull_NONE_getInstance());
    _get_glyph__h1hxaz($this).xx();
    $this.vd_1.xw(_get_glyph__h1hxaz($this).mq('uVP'), $this.rg_1);
    $this.vd_1.zw(_get_glyph__h1hxaz($this).mq('uRight'), rx, ry, rz);
    $this.vd_1.zw(_get_glyph__h1hxaz($this).mq('uUp'), ux, uy, uz);
    $this.vd_1.nx();
    $this.vd_1.bx(_get_glyph__h1hxaz($this).mq('uTex'), 0);
    squares($this, _get_signs__bexdc5($this));
  }
  function Companion_16() {
    Companion_instance_16 = this;
    this.v12_1 = 0.017453292;
    this.w12_1 = 1.0646509;
    this.x12_1 = 21.0;
    this.y12_1 = 0.93;
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.z12_1 = new Int32Array([16767050, 16751580, 8841983]);
    var tmp_0 = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp_0.a13_1 = new Int32Array([16762074, 16768488, 16777215, 16755144]);
    var tmp_1 = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp_1.b13_1 = new Int32Array([15764028, 15249978, 14243899, 12154426]);
  }
  var Companion_instance_16;
  function Companion_getInstance_16() {
    if (Companion_instance_16 == null)
      new Companion_16();
    return Companion_instance_16;
  }
  function Scene$has$lambda(it) {
    return true;
  }
  function Scene$clock$lambda() {
    return 720;
  }
  function Scene$today$lambda() {
    return new Day(2026, 7, 1);
  }
  function Scene$hole$delegate$lambda() {
    return new Float32Array(20480);
  }
  function Scene$_get_hole_$ref_780xf6() {
    return constructCallableReference(function (p0) {
      return _get_hole__d7qaa3(p0);
    }, 1, 0, 1);
  }
  function create$solid(this$0, n) {
    // Inline function 'kotlin.let' call
    var it = Companion_instance_14.zx(this$0.vd_1, this$0.wd_1(n));
    return new Batch(it, it);
  }
  function Scene$lotSigns$lambda($p, this$0) {
    return function (x, n) {
      var z = $p.k13() + 0.55;
      _get_depot__ikn3z7(this$0).zv(x, 0.0, z, 0.0, 0.92);
      _get_blobs__jewp9h(this$0).zv(x, 0.0, z, 0.0, 0.95, 0.95, 0.7);
      Glyphs_instance.rw(_get_signs__bexdc5(this$0), 12, x, 1.6, z, 0.54, n > 0 ? 16763196 : 10134461);
      Glyphs_instance.tw(_get_signs__bexdc5(this$0), n, x, 1.6, z, 0.43);
      return Unit_instance;
    };
  }
  function send$put(o, this$0, b) {
    b.ht_1 = imul(o._v, 4);
    var tmp0 = b.ft_1;
    var tmp2 = this$0.ze_1;
    var tmp4 = o._v;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = imul(b.gt_1, 16);
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, tmp2, tmp4, 0, endIndex);
    o._v = o._v + imul(b.gt_1, 16) | 0;
  }
  function Scene(gpu, mesh, tick) {
    Companion_getInstance_16();
    this.vd_1 = gpu;
    this.wd_1 = mesh;
    this.xd_1 = tick;
    this.yd_1 = null;
    this.zd_1 = new Sky(1, 1, 0.0);
    this.ae_1 = false;
    this.be_1 = new Fx();
    this.ce_1 = 0.0;
    this.de_1 = 0.0;
    this.ee_1 = 1.0;
    this.fe_1 = 1.0;
    this.ge_1 = false;
    this.he_1 = false;
    this.ie_1 = false;
    this.je_1 = false;
    var tmp = this;
    tmp.ke_1 = Scene$has$lambda;
    this.le_1 = 0;
    this.me_1 = -1;
    this.ne_1 = -1;
    var tmp_0 = this;
    tmp_0.oe_1 = Scene$clock$lambda;
    this.pe_1 = 0.0;
    var tmp_1 = this;
    tmp_1.qe_1 = Scene$today$lambda;
    this.re_1 = -1;
    this.se_1 = false;
    this.te_1 = 1;
    this.ue_1 = 1;
    this.ve_1 = 0.0;
    this.we_1 = 1.0646509;
    this.xe_1 = false;
    this.ye_1 = 0;
    this.ze_1 = new Float32Array(16384);
    this.kf_1 = null;
    this.qf_1 = emptyList();
    this.dg_1 = HashMap_init_$Create$();
    this.eg_1 = 0;
    this.fg_1 = new Relief();
    this.gg_1 = null;
    this.hg_1 = -1;
    this.ig_1 = '';
    this.jg_1 = false;
    this.lg_1 = 0;
    var tmp_2 = this;
    tmp_2.mg_1 = lazy(Scene$hole$delegate$lambda);
    this.ng_1 = 0.0;
    this.og_1 = 2048;
    this.pg_1 = new Float32Array(16);
    this.qg_1 = new Float32Array(16);
    this.rg_1 = new Float32Array(16);
    this.sg_1 = new Float32Array(16);
    this.tg_1 = new Float32Array(16);
    this.ug_1 = new Float32Array(16);
    this.vg_1 = 0.0;
    this.wg_1 = 0.0;
    this.xg_1 = 60.0;
    this.yg_1 = 0.0;
    this.zg_1 = 0.0;
    this.ah_1 = 60.0;
    this.bh_1 = new Float32Array(3);
    var tmp_3 = this;
    // Inline function 'kotlin.also' call
    var this_0 = new Float32Array(3);
    // Inline function 'kotlin.math.sqrt' call
    var x = 0.55 * 0.55 + 1.15 * 1.15 + 0.4 * 0.4;
    var l = Math.sqrt(x);
    this_0[0] = -0.55 / l;
    this_0[1] = 1.15 / l;
    this_0[2] = 0.4 / l;
    tmp_3.ch_1 = this_0;
    this.dh_1 = true;
    this.eh_1 = new Float32Array(4);
    this.fh_1 = 1 / 60.0;
    this.gh_1 = new Float32Array(300);
    this.hh_1 = 0;
    this.ih_1 = 0.0;
    this.jh_1 = new Float32Array(4);
    this.kh_1 = null;
  }
  protoOf(Scene).l13 = function (v) {
    if (!(this.he_1 === v)) {
      this.he_1 = v;
      aim(this);
    }
  };
  protoOf(Scene).om = function (v) {
    if (!(this.me_1 === v)) {
      this.me_1 = v;
      this.m13();
    }
  };
  protoOf(Scene).qm = function (v) {
    if (!(this.ne_1 === v)) {
      this.ne_1 = v;
      this.m13();
    }
  };
  protoOf(Scene).m13 = function () {
    this.pe_1 = 1.0;
    var s = Daylight_getInstance().fs(this.qe_1(), this.oe_1(), this.me_1, this.ne_1);
    if (!s.xs(this.zd_1)) {
      this.zd_1 = s;
      this.ae_1 = true;
    }
  };
  protoOf(Scene).n13 = function (degrees) {
    this.we_1 = degrees * 0.017453292;
    aim(this);
  };
  protoOf(Scene).o13 = function (x, z, d, degrees) {
    this.we_1 = degrees * 0.017453292;
    this.vg_1 = x;
    this.wg_1 = z;
    this.xg_1 = d;
    this.yg_1 = x;
    this.zg_1 = z;
    this.ah_1 = d;
    this.xe_1 = true;
  };
  protoOf(Scene).p13 = function (p, cut) {
    this.xe_1 = false;
    this.we_1 = 1.0646509;
    this.yd_1 = p;
    this.m13();
    this.ae_1 = true;
    this.be_1.s3();
    this.re_1 = -1;
    this.se_1 = false;
    aim(this);
    if (cut) {
      this.vg_1 = this.yg_1;
      this.wg_1 = this.zg_1;
      this.xg_1 = this.ah_1 * 1.09;
    }
  };
  protoOf(Scene).ki = function (p, cut, $super) {
    cut = cut === VOID ? true : cut;
    var tmp;
    if ($super === VOID) {
      this.p13(p, cut);
      tmp = Unit_instance;
    } else {
      tmp = $super.p13.call(this, p, cut);
    }
    return tmp;
  };
  protoOf(Scene).q13 = function () {
    this.dh_1 = true;
  };
  protoOf(Scene).kl = function () {
    this.be_1.ov_1 = 1.6;
  };
  protoOf(Scene).fo = function () {
    this.ae_1 = true;
  };
  protoOf(Scene).r13 = function (l, t, r, b) {
    if (l === this.ce_1 && t === this.de_1 && r === this.ee_1 && b === this.fe_1)
      return Unit_instance;
    this.ce_1 = l;
    this.de_1 = t;
    this.ee_1 = r;
    this.fe_1 = b;
    aim(this);
  };
  protoOf(Scene).s13 = function () {
    this.af_1 = new Program(this.vd_1, '#version 300 es\n\nlayout(location=0) in vec3 aPos; layout(location=1) in vec4 aNor; layout(location=2) in vec4 aCol; layout(location=3) in vec4 aMat;\nlayout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3;\nuniform mat4 uVP; uniform mat4 uSunVP;\n\nvoid turn(inout vec3 p, inout vec3 n){\n  float c=cos(i1.y), s=sin(i1.y); p=vec3(p.x, p.y*c+p.z*s, p.z*c-p.y*s); n=vec3(n.x, n.y*c+n.z*s, n.z*c-n.y*s);\n  c=cos(i1.z); s=sin(i1.z); p=vec3(p.x*c-p.y*s, p.x*s+p.y*c, p.z); n=vec3(n.x*c-n.y*s, n.x*s+n.y*c, n.z);\n  p*=vec3(1.-i1.w*.5, 1.+i1.w, 1.-i1.w*.5)*i1.x;\n  c=cos(i0.w); s=sin(i0.w); p=vec3(p.x*c-p.z*s, p.y, p.x*s+p.z*c); n=vec3(n.x*c-n.z*s, n.y, n.x*s+n.z*c);\n  p+=i0.xyz;\n}\n\nout vec3 vN; out vec3 vC; out vec3 vW; out vec4 vM; out vec3 vS;\nvoid main(){ vec3 p=aPos, n=aNor.xyz; p.z*=1.+i3.z; p.xy*=1.-i3.z*.4; turn(p,n);\n  vN=n; vW=p; vec3 c=mix(aCol.rgb, i2.rgb, aCol.a); vC=c*c; vM=vec4(aMat.x, aMat.z, aMat.w+max(i2.w,0.), min(i2.w,0.)); vec4 s=uSunVP*vec4(p,1.); vS=s.xyz*.5+.5; gl_Position=uVP*vec4(p,1.); }\n', '#version 300 es\nprecision highp float;\n\nuniform highp sampler2DShadow uShadow; uniform vec4 uTexel;\nfloat sun(vec3 s){\n  if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.) return 1.;\n  float z=s.z-uTexel.z; vec2 t=uTexel.xy*.9;\n  return (texture(uShadow,vec3(s.xy+vec2(-t.x,-.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(.4*t.x,-t.y),z))+texture(uShadow,vec3(s.xy+vec2(t.x,.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(-.4*t.x,t.y),z)))*.25;\n}\n\nin vec3 vN; in vec3 vC; in vec3 vW; in vec4 vM; in vec3 vS; out vec4 o;\nuniform vec3 uEye, uL, uSunC, uSky, uEarth; uniform float uAlpha;\nvoid main(){ vec3 base=vC;\n  vec3 N=normalize(vN), V=normalize(uEye-vW); float ao=vM.x, gloss=vM.y, nl=dot(N,uL);\n  float sh=nl>0.?sun(vS+vec3(0.,0.,-.0012*(1.-nl))):1.; float d=clamp(nl*.88+.12,0.,1.)*sh;\n  vec3 amb=mix(uEarth,uSky,N.y*.5+.5)*(ao*.85+.15*ao*ao); vec3 c=base*(amb+uSunC*d*mix(1.,ao,.35));\n  vec3 H=normalize(uL+V); float sp=pow(max(dot(N,H),0.),mix(10.,120.,gloss)); c+=uSunC*sp*gloss*gloss*.55*sh;\n  float f=pow(1.-max(dot(N,V),0.),3.); c+=uSky*f*(.05+.3*gloss)*ao;\n  c+=base*vM.z*.9; c*=1.+vM.w; o=vec4(sqrt(c/(1.+max(c-.75,0.)*.55)),uAlpha);\n}\n');
    this.bf_1 = new Program(this.vd_1, '#version 300 es\n\nlayout(location=0) in vec3 aPos; layout(location=1) in vec4 aNor; layout(location=2) in vec4 aCol; layout(location=3) in vec4 aMat;\nlayout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3;\nuniform mat4 uVP; uniform mat4 uSunVP;\n\nvoid turn(inout vec3 p, inout vec3 n){\n  float c=cos(i1.y), s=sin(i1.y); p=vec3(p.x, p.y*c+p.z*s, p.z*c-p.y*s); n=vec3(n.x, n.y*c+n.z*s, n.z*c-n.y*s);\n  c=cos(i1.z); s=sin(i1.z); p=vec3(p.x*c-p.y*s, p.x*s+p.y*c, p.z); n=vec3(n.x*c-n.y*s, n.x*s+n.y*c, n.z);\n  p*=vec3(1.-i1.w*.5, 1.+i1.w, 1.-i1.w*.5)*i1.x;\n  c=cos(i0.w); s=sin(i0.w); p=vec3(p.x*c-p.z*s, p.y, p.x*s+p.z*c); n=vec3(n.x*c-n.z*s, n.y, n.x*s+n.z*c);\n  p+=i0.xyz;\n}\n\nvoid main(){ vec3 p=aPos, n=aNor.xyz; p.z*=1.+i3.z; p.xy*=1.-i3.z*.4; turn(p,n); gl_Position=uSunVP*vec4(p,1.); }\n', '#version 300 es\nprecision mediump float; void main(){}');
    this.cf_1 = new Program(this.vd_1, '#version 300 es\n\nlayout(location=0) in vec3 aPos; layout(location=1) in vec4 aNor; layout(location=2) in vec4 aCol; layout(location=3) in vec4 aMat;\nlayout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3;\nuniform mat4 uVP; uniform mat4 uSunVP;\n\nvoid turn(inout vec3 p, inout vec3 n){\n  float c=cos(i1.y), s=sin(i1.y); p=vec3(p.x, p.y*c+p.z*s, p.z*c-p.y*s); n=vec3(n.x, n.y*c+n.z*s, n.z*c-n.y*s);\n  c=cos(i1.z); s=sin(i1.z); p=vec3(p.x*c-p.y*s, p.x*s+p.y*c, p.z); n=vec3(n.x*c-n.y*s, n.x*s+n.y*c, n.z);\n  p*=vec3(1.-i1.w*.5, 1.+i1.w, 1.-i1.w*.5)*i1.x;\n  c=cos(i0.w); s=sin(i0.w); p=vec3(p.x*c-p.z*s, p.y, p.x*s+p.z*c); n=vec3(n.x*c-n.z*s, n.y, n.x*s+n.z*c);\n  p+=i0.xyz;\n}\n\nout vec3 vN; out vec3 vW; out vec3 vM; out vec3 vS; out vec2 vT; flat out vec4 vC;\nvoid main(){ vec3 p=aPos, n=aNor.xyz; p.z*=1.+i3.z; p.xy*=1.-i3.z*.4; turn(p,n);\n  vec4 b=aCol*255.; vT=vec2(b.x+b.y*256.,b.z+b.w*256.)/65535.; vN=n; vW=p; vM=vec3(aMat.x,aMat.z,aMat.w); vC=i2; vec4 s=uSunVP*vec4(p,1.); vS=s.xyz*.5+.5; gl_Position=uVP*vec4(p,1.); }\n', '#version 300 es\nprecision highp float;\n\nuniform highp sampler2DShadow uShadow; uniform vec4 uTexel;\nfloat sun(vec3 s){\n  if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.) return 1.;\n  float z=s.z-uTexel.z; vec2 t=uTexel.xy*.9;\n  return (texture(uShadow,vec3(s.xy+vec2(-t.x,-.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(.4*t.x,-t.y),z))+texture(uShadow,vec3(s.xy+vec2(t.x,.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(-.4*t.x,t.y),z)))*.25;\n}\n\nin vec3 vN; in vec3 vW; in vec3 vM; in vec3 vS; in vec2 vT; flat in vec4 vC; out vec4 o; uniform sampler2D uSkin; uniform vec3 uEye, uL, uTint;\nvoid main(){ vec4 t=texture(uSkin,vT,-.4); vec3 c=t.rgb+t.a*1.5*vC.rgb, N=normalize(vN), V=normalize(uEye-vW); float ao=vM.x, nl=dot(N,uL), sh=nl>0.?sun(vS+vec3(0.,0.,-.0012*(1.-nl))):1.;\n  c*=(.8+.27*clamp(nl,0.,1.)*sh)*(.58+.42*ao)*uTint;\n  float g=vM.y*vM.y; c+=pow(max(dot(N,normalize(uL+V)),0.),60.)*g*.5*sh+pow(1.-max(dot(N,V),0.),3.)*g*.16*ao;\n  c+=t.rgb*vM.z*.7+c*max(vC.a,0.)+max(vC.a,0.)*.12; o=vec4(c,1.); }\n');
    this.df_1 = new Program(this.vd_1, '#version 300 es\n\nlayout(location=0) in vec3 aPos; layout(location=1) in vec4 aNor; layout(location=2) in vec4 aCol; layout(location=3) in vec4 aMat;\nlayout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3;\nuniform mat4 uVP; uniform mat4 uSunVP;\n\nvoid turn(inout vec3 p, inout vec3 n){\n  float c=cos(i1.y), s=sin(i1.y); p=vec3(p.x, p.y*c+p.z*s, p.z*c-p.y*s); n=vec3(n.x, n.y*c+n.z*s, n.z*c-n.y*s);\n  c=cos(i1.z); s=sin(i1.z); p=vec3(p.x*c-p.y*s, p.x*s+p.y*c, p.z); n=vec3(n.x*c-n.y*s, n.x*s+n.y*c, n.z);\n  p*=vec3(1.-i1.w*.5, 1.+i1.w, 1.-i1.w*.5)*i1.x;\n  c=cos(i0.w); s=sin(i0.w); p=vec3(p.x*c-p.z*s, p.y, p.x*s+p.z*c); n=vec3(n.x*c-n.z*s, n.y, n.x*s+n.z*c);\n  p+=i0.xyz;\n}\n\nout vec3 vN; out vec3 vW; out vec3 vS; out vec3 vP; out vec4 vC;\nvoid main(){ vec3 p=aPos, n=aNor.xyz; n.y/=max(i3.x,.2); n=normalize(n); p.y=i3.y+p.y*i3.x; p.z*=1.+i3.z; turn(p,n);\n  vN=n; vW=p; vP=aPos; vC=vec4(mix(aCol.rgb,i2.rgb,aCol.a),aMat.x); vec4 s=uSunVP*vec4(p,1.); vS=s.xyz*.5+.5; gl_Position=uVP*vec4(p,1.); }\n', '#version 300 es\nprecision highp float;\n\nuniform highp sampler2DShadow uShadow; uniform vec4 uTexel;\nfloat sun(vec3 s){\n  if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.) return 1.;\n  float z=s.z-uTexel.z; vec2 t=uTexel.xy*.9;\n  return (texture(uShadow,vec3(s.xy+vec2(-t.x,-.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(.4*t.x,-t.y),z))+texture(uShadow,vec3(s.xy+vec2(t.x,.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(-.4*t.x,t.y),z)))*.25;\n}\n\nfloat h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }\n\nin vec3 vN; in vec3 vW; in vec3 vS; in vec3 vP; in vec4 vC; out vec4 o; uniform vec3 uL, uTint;\nvoid main(){ vec3 N=normalize(vN); float nl=dot(N,uL), sh=nl>0.?sun(vS+vec3(0.,0.,-.0014)):1.; vec2 f=floor(vP.xz*30.+vP.y*7.); float a=h(f), b=h(f+71.7);\n  vec3 c=vC.rgb*(.66+.42*clamp(nl*.8+.2,0.,1.)*sh)*(.86+.28*a)*(.7+.3*vC.a); c+=step(.965,b)*.22; o=vec4(c*uTint,1.); }\n');
    this.hf_1 = new Program(this.vd_1, '#version 300 es\n\nlayout(location=0) in vec2 aQ; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3; uniform mat4 uVP, uSunVP; out vec2 vT; out vec3 vS; out float vA;\nvoid main(){ vec2 k=aQ*.5+.5; vT=mix(i2.xy,i2.zw,k); vA=mix(i3.x,i3.y,k.x)*mix(i3.z,i3.w,k.y); vec4 w=vec4(i0.xyz+vec3(aQ.x*i0.w,0.,0.)+aQ.y*i1.xyz,1.); vec4 s=uSunVP*w; vS=s.xyz*.5+.5; gl_Position=uVP*w; }\n', '#version 300 es\nprecision highp float;\n\nuniform highp sampler2DShadow uShadow; uniform vec4 uTexel;\nfloat sun(vec3 s){\n  if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.) return 1.;\n  float z=s.z-uTexel.z; vec2 t=uTexel.xy*.9;\n  return (texture(uShadow,vec3(s.xy+vec2(-t.x,-.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(.4*t.x,-t.y),z))+texture(uShadow,vec3(s.xy+vec2(t.x,.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(-.4*t.x,t.y),z)))*.25;\n}\n\nin vec2 vT; in vec3 vS; in float vA; uniform sampler2D uTex; uniform vec3 uFloor; uniform float uDark; out vec4 o;\nvoid main(){ vec4 t=texture(uTex,vT); float a=t.a*vA; if(a<.01) discard; float s=sun(vS+vec3(0.,0.,.0004)); o=vec4(t.rgb*uFloor*mix(vec3(uDark,uDark*1.05,uDark*1.2),vec3(1.),s),a); }\n');
    this.kg_1 = new Program(this.vd_1, '#version 300 es\n\nlayout(location=0) in vec2 aQ; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3; uniform mat4 uVP, uSunVP; out vec2 vT; out vec3 vS; out float vA;\nvoid main(){ vec2 k=aQ*.5+.5; vT=mix(i2.xy,i2.zw,k); vA=mix(i3.x,i3.y,k.x)*mix(i3.z,i3.w,k.y); vec4 w=vec4(i0.xyz+vec3(aQ.x*i0.w,0.,0.)+aQ.y*i1.xyz,1.); vec4 s=uSunVP*w; vS=s.xyz*.5+.5; gl_Position=uVP*w; }\n', '#version 300 es\nprecision highp float; in vec2 vT; in float vA; uniform sampler2D uTex; uniform vec3 uFloor; uniform float uTime, uWide; out vec4 o;\nvoid main(){ vec4 t=texture(uTex,vT); vec2 p=vT*vec2(uWide,1.); float m=smoothstep(.03,.24,t.b-t.r);\n  vec2 w=.0021*vec2(sin(p.y*31.+uTime*.9)+sin(p.y*17.-uTime*.6),sin(p.x*27.+uTime*.8)+sin(p.x*13.-uTime*.5)); vec3 c=mix(t.rgb,texture(uTex,vT+w*m).rgb,m);\n  float n=sin(p.x*46.+uTime*.7+2.2*sin(p.y*31.-uTime*.5))*sin(p.y*58.-uTime*.6+2.2*sin(p.x*23.+uTime*.4)); c+=m*.075*smoothstep(.45,1.,n); o=vec4(c*uFloor,vA); }\n');
    this.if_1 = new Program(this.vd_1, '#version 300 es\n\nlayout(location=0) in vec2 aQ; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3; uniform mat4 uVP, uSunVP; out vec2 vT; out vec3 vS; out float vA;\nvoid main(){ vec2 k=aQ*.5+.5; vT=mix(i2.xy,i2.zw,k); vA=mix(i3.x,i3.y,k.x)*mix(i3.z,i3.w,k.y); vec4 w=vec4(i0.xyz+vec3(aQ.x*i0.w,0.,0.)+aQ.y*i1.xyz,1.); vec4 s=uSunVP*w; vS=s.xyz*.5+.5; gl_Position=uVP*w; }\n', '#version 300 es\nprecision highp float;\n\nfloat h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }\n\nin vec2 vT; uniform highp sampler2D uCells; uniform sampler2D uPic; uniform vec3 uPaint[10]; uniform vec3 uTint, uTray; uniform float uFlip; out vec4 o;\nfloat n(vec2 p){ vec2 i=floor(p), f=fract(p); f*=f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y); }\nvec4 at(ivec2 i){ return texelFetch(uCells,clamp(i,ivec2(0),ivec2(63,44)),0); }\n/* Steps between neighbours are evened out, but never across a place where the sand broke apart: there the edge is rough. */\nvec2 way(vec2 g){ vec2 b=g-.5+(vec2(n(g*2.3),n(g*2.3+40.))-.5)*1.1, f=fract(b); ivec2 i=ivec2(floor(b)); vec4 a=at(i), c=at(i+ivec2(1,0)), d=at(i+ivec2(0,1)), e=at(i+ivec2(1,1)); vec2 m=f.y<.5?(f.x<.5?a.xy:c.xy):(f.x<.5?d.xy:e.xy);\n  vec4 w=vec4((1.-f.x)*(1.-f.y),f.x*(1.-f.y),(1.-f.x)*f.y,f.x*f.y)*step(vec4(distance(a.xy,m),distance(c.xy,m),distance(d.xy,m),distance(e.xy,m)),vec4(2.4)); return (a.xy*w.x+c.xy*w.y+d.xy*w.z+e.xy*w.w)/(w.x+w.y+w.z+w.w); }\nvoid main(){ vec2 g=vT; vec2 q=abs(g-vec2(32.,22.5))-vec2(28.8,19.3); float d=length(max(q,0.))+min(max(q.x,q.y),0.)-3.2, a=fwidth(g.x)*.75, cover=smoothstep(a,-a,d); if(cover<=0.) discard;\n  vec4 e=texture(uCells,vec2(g.x/64.,47.5/48.)); float over=g.y-e.r; vec2 p=over>.6?g:g+way(g);\n  float r=n(p*6.1), l=r-n(p*6.1+vec2(.55,-.6)), s=h(floor(p*8.)), t=n(p*vec2(.7,1.5)+9.);\n  vec3 bed=uTray*(.955+.05*r+.05*l)*(1.-.30*exp(-max(over,0.)*.75))*(1.-.24*exp(d*.85));\n  vec3 k; if(textureSize(uPic,0).x<9){ float m=texelFetch(uCells,ivec2(g),0).b; k=m>.5?uPaint[int(m+.5)-1]:bed; }\n  else { vec2 z=vec2(1./64.,-1./45.); vec2 u=vec2(p.x/64.,1.-p.y/45.); if(uFlip>.5){ u.x=1.-u.x; z.x=-z.x; } k=textureGrad(uPic,u,dFdx(g)*z,dFdy(g)*z).rgb; }\n  k*=.965+.05*s+.03*t+.20*l; k+=step(.9935,s)*.30; float top=e.r<44.6?1.:0.; k=mix(k,vec3(1.),top*.26*smoothstep(-.75,-.05,over)); k*=1.-.12*exp(d*1.1);\n  float on=smoothstep(a,-a,over+.12*top*(r-.5)*2.)*smoothstep(-a,a,g.y-e.g+.02); o=vec4(mix(bed,k,on)*uTint,cover); }\n');
    this.jf_1 = new Program(this.vd_1, '#version 300 es\n\nlayout(location=0) in vec2 aQ; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3; uniform mat4 uVP, uSunVP; out vec2 vT; out vec3 vS; out float vA;\nvoid main(){ vec2 k=aQ*.5+.5; vT=mix(i2.xy,i2.zw,k); vA=mix(i3.x,i3.y,k.x)*mix(i3.z,i3.w,k.y); vec4 w=vec4(i0.xyz+vec3(aQ.x*i0.w,0.,0.)+aQ.y*i1.xyz,1.); vec4 s=uSunVP*w; vS=s.xyz*.5+.5; gl_Position=uVP*w; }\n', '#version 300 es\nprecision highp float;\n\nfloat h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }\n\nin vec2 vT; uniform highp sampler2D uCells; uniform vec3 uPaint[10]; uniform vec3 uTint, uTray, uAimC; uniform vec4 uAim; uniform float uGlow, uHigh; out vec4 o;\nfloat n(vec2 p){ vec2 i=floor(p), f=fract(p); f*=f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y); }\nvec4 at(vec2 p){ ivec2 i=ivec2(floor(p)); if(i.y<0||i.y>79) return vec4(0.); return texelFetch(uCells,ivec2(clamp(i.x,0,63),i.y),0); }\nvoid main(){ vec2 g=vT; vec2 q=abs(g-vec2(32.,40.))-vec2(28.8,36.8); float d=length(max(q,0.))+min(max(q.x,q.y),0.)-3.2, a=fwidth(g.x)*.75, cover=smoothstep(a,-a,d); if(cover<=0.) discard;\n  float r=n(g*6.1), l=r-n(g*6.1+vec2(.55,-.6)), s=h(floor(g*8.)), t=n(g*vec2(.7,1.5)+9.);\n  vec2 p=g+(vec2(n(g*2.7),n(g*2.7+40.))-.5)*1.0+(vec2(n(g*.8),n(g*.8+70.))-.5)*1.1; vec4 c=at(p);\n  if(c.r>.5){ vec3 k=uPaint[int(c.r+.5)-1]; float lit=0., dark=0.;\n    for(int i=1;i<6;i++){ float w=float(i)*.42; vec4 u=at(p+vec2(-.35,1.)*w), b=at(p+vec2(.35,-1.)*w); if(abs(u.r-c.r)>.5) lit+=u.r<.5?.095:.045; if(abs(b.r-c.r)>.5) dark+=.055; }\n    k*=(.94+.10*c.b)*(.965+.05*s+.03*t+.20*l); k+=step(.9935,s)*.30; k=mix(k,vec3(1.),lit); k*=(1.-dark)*(1.-.12*exp(d*1.1)); k=mix(k,vec3(1.,.985,.88),c.g*uGlow); o=vec4(k*uTint,cover); return; }\n  float near=0.; for(int i=1;i<4;i++) near+=step(.5,at(p-vec2(.4,1.)*float(i)*.8).r); vec3 bed=uTray*(.955+.05*r+.05*l)*(1.-.24*exp(d*.85))*(1.-.055*near);\n  float w=smoothstep(-.4,.4,g.x-uAim.x)*smoothstep(.4,-.4,g.x-uAim.y)*step(g.y,uAim.z)*uAim.w; bed=mix(bed,uAimC,w*(.20+.10*step(.5,fract(g.y*.125+g.x*.125))));\n  bed=mix(bed,vec3(.93,.22,.24),uHigh*smoothstep(58.,80.,g.y)*.55); o=vec4(bed*uTint,cover); }\n');
    this.ef_1 = new Program(this.vd_1, '#version 300 es\n\nlayout(location=0) in vec2 aQ; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; uniform mat4 uVP; out vec2 vP; flat out vec3 vH;\nvoid main(){ vec2 h=i1.xy+.55; vP=aQ*h; vH=i1.xyz; float c=cos(i0.w), s=sin(i0.w); vec2 q=vec2(vP.x*c-vP.y*s, vP.x*s+vP.y*c); gl_Position=uVP*vec4(i0.x+q.x, .012, i0.z+q.y, 1.); }\n', '#version 300 es\nprecision mediump float; in vec2 vP; flat in vec3 vH; out vec4 o;\nvoid main(){ vec2 q=abs(vP)-vH.xy+.2; float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.2; float a=1.-smoothstep(-.25,.5,d); o=vec4(.05,.06,.16,a*a*vH.z); }\n');
    this.ff_1 = new Program(this.vd_1, '#version 300 es\n\nlayout(location=0) in vec2 aQ; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; uniform mat4 uVP; uniform vec3 uRight, uUp; out vec2 vP; out vec4 vC; flat out vec3 vK;\nvoid main(){ float c=cos(i2.x), s=sin(i2.x); vec2 q=aQ; vP=q; if(i2.y==2.) q.y*=cos(i2.w); if(i2.y==7.) q.x*=.3+.7*abs(cos(i2.w)); q=vec2(q.x*c-q.y*s,q.x*s+q.y*c)*i0.w; vC=i1; vK=vec3(i2.y,i2.z,i2.w); vec3 r=uRight, u=uUp; if(i2.y==4.||i2.y==6.){ r=vec3(1.,0.,0.); u=vec3(0.,0.,-1.); } gl_Position=uVP*vec4(i0.xyz+r*q.x+u*q.y,1.); }\n', '#version 300 es\nprecision highp float; in vec2 vP; in vec4 vC; flat in vec3 vK; out vec4 o; uniform vec3 uLv;\nfloat star(vec2 p){ p.x=abs(p.x); const vec2 a=vec2(.809,-.588), b=vec2(-.809,-.588); p-=2.*max(dot(a,p),0.)*a; p-=2.*max(dot(b,p),0.)*b; p.x=abs(p.x); p.y-=.92; vec2 k=.46*vec2(.588,.809)-vec2(0.,1.)*.0; vec2 ba=vec2(.5878*.42,-.92+.42*.8090); float t=clamp(dot(p,ba)/dot(ba,ba),0.,1.); return length(p-ba*t)*sign(p.y*ba.x-p.x*ba.y); }\nvoid main(){ float r=length(vP), k=vK.x; vec3 c=vC.rgb; float a=0.;\n  if(k<.5){ if(r>1.) discard; float w=.035*sin(vP.x*5.+vK.z*5.)*sin(vP.y*4.+vK.z*9.); float z=sqrt(max(1.-r*r,0.)); vec3 n=vec3(vP,z); float l=dot(n,uLv)*.5+.5; c=mix(c*vec3(.84,.87,.95),c,smoothstep(.2,.8,l)); a=smoothstep(1.,.42,r+w+max(vK.y-.45,0.)*.9); }\n  else if(k<1.5){ float d=star(vP); float w=fwidth(d)*1.2; a=smoothstep(w,-w,d); c+=.35*smoothstep(-.1,-.4,d); }\n  else if(k<2.5){ vec2 q=abs(vP)-vec2(.62,.95); a=step(max(q.x,q.y),0.); c*=.8+.35*abs(cos(vK.z)); }\n  else if(k<3.5){ float g=max(0.,1.-r); a=g*g*1.6+pow(max(0.,1.-abs(vP.x)*9.),2.)*max(0.,1.-abs(vP.y))+pow(max(0.,1.-abs(vP.y)*9.),2.)*max(0.,1.-abs(vP.x)); a=min(a,1.); }\n  else if(k<4.5){ float t=abs(r-.82); a=smoothstep(.17,.05,t); }\n  else if(k<6.5){ float g=max(0.,1.-r); a=k<5.5?min(1.,g*g*2.4):g*g*(3.-2.*g); }\n  else if(k>9.5){ vec2 q=abs(vP)-.72; float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.27, w=fwidth(d); a=smoothstep(w*.6,-w*.6,d); }\n  else if(k>8.5){ vec2 q=abs(vP)-.76; float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.22, w=fwidth(d); a=smoothstep(w*.6,-w*.6,d); float e=smoothstep(-.26,-.02,d), s=fract(sin(dot(floor(vP*9.+vK.z*31.),vec2(12.9898,78.233)))*43758.5453); c*=.93+.13*s+.07*(vP.y-vP.x*.4); c=mix(c,vec3(1.),e*.42*smoothstep(-.1,.9,dot(vP,vec2(-.45,.9)))); c*=1.-e*.30*smoothstep(-.1,.9,dot(vP,vec2(.45,-.9))); }\n  else if(k>7.5){ float d=r+.16*sin(vP.x*4.+vK.z*9.)*sin(vP.y*5.+vK.z*5.); a=smoothstep(1.,.78,d); c*=.8+.34*smoothstep(-.7,.7,dot(vP,uLv.xy)); }\n  else { vec2 q=abs(vP); float d=length(q+vec2(.68,0.))-1.21; a=smoothstep(.05,-.05,d); c*=.86+.2*smoothstep(.02,.09,q.x); }\n  a*=vC.a; if(a<.004) discard; o=vec4(c,a); }\n');
    this.gf_1 = new Program(this.vd_1, '#version 300 es\n\nlayout(location=0) in vec2 aQ; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3; uniform mat4 uVP; uniform vec3 uRight, uUp; out vec2 vT; out vec4 vC;\nvoid main(){ vec3 r=uRight,u=uUp; if(i0.w>.5){ r=vec3(1.,0.,0.); u=vec3(0.,0.,-1.); } vT=mix(i2.xy,i2.zw,vec2(aQ.x*.5+.5,.5-aQ.y*.5)); vC=i3; gl_Position=uVP*vec4(i0.xyz+r*(i1.x+aQ.x*i1.z)+u*(i1.y+aQ.y*i1.w),1.); }\n', '#version 300 es\nprecision mediump float; in vec2 vT; in vec4 vC; uniform sampler2D uTex; out vec4 o; void main(){ vec4 t=texture(uTex,vT); o=t*vec4(vC.rgb*vC.a,vC.a); if(o.a<.004) discard; }');
    this.ye_1 = this.vd_1.dx();
    this.lf_1 = new Batch(Companion_instance_14.zx(this.vd_1, this.wd_1('arrow')));
    this.mf_1 = create$solid(this, 'heli');
    this.nf_1 = create$solid(this, 'rotor');
    this.of_1 = create$solid(this, 'depot');
    this.pf_1 = new Batch(null);
    this.xf_1 = new Batch(null);
    this.yf_1 = new Batch(null);
    this.zf_1 = new Batch(null);
    this.ag_1 = new Batch(null);
    this.rf_1 = new Batch(null);
    this.sf_1 = new Batch(null);
    this.tf_1 = new Batch(null);
    this.uf_1 = new Batch(null);
    this.vf_1 = new Batch(null);
    this.wf_1 = new Batch(null);
    var tmp = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.bg_1 = [_get_heli__d7jwi9(this), _get_rotor__bsfwmh(this), _get_depot__ikn3z7(this)];
    var tmp_0 = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp_0.cg_1 = arrayConcat([_get_opaque__gufa4q(this), [_get_arrow__jsldeg(this), _get_blobs__jewp9h(this), _get_pools__cqmejq(this), _get_parts__cy9fyn(this), _get_signs__bexdc5(this), _get_sea__e6gkki(this), _get_isle__d8cmtk(this), _get_pane__dbvqoz(this), _get_lot__e6cbj4(this), _get_beach__jj06r6(this), _get_bays__d46uvm(this), _get_fest__d6ggrv(this)]]);
    this.dg_1.s3();
    this.hg_1 = -1;
    this.ig_1 = '';
    this.eg_1 = this.vd_1.qx(64, 48);
    this.gg_1 = null;
    this.kf_1 = null;
    this.lg_1 = this.vd_1.qx(64, 80);
    var tmp_1 = this.yd_1;
    var tmp0_safe_receiver = tmp_1 instanceof DropPlay ? tmp_1 : null;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.tj_1 = true;
    }
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var indexedObject = [_get_sand__ddj4g7(this), _get_hollow__f6bu9w(this)];
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var q = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      q.xx();
      var inductionVariable_0 = 0;
      var last_0 = get_PAINT().length - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var i = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          this.vd_1.zw(q.mq('uPaint[' + i + ']'), red(get_PAINT()[i]), green(get_PAINT()[i]), blue(get_PAINT()[i]));
        }
         while (inductionVariable_0 <= last_0);
    }
    this.vd_1.ix(this.og_1);
    this.ae_1 = true;
  };
  protoOf(Scene).t13 = function (width, height) {
    if (!(wide(this, width, height) === wide(this, this.te_1, this.ue_1)))
      this.ae_1 = true;
    if (this.ee_1 > 1.0 && this.te_1 > 1) {
      var kx = width / this.te_1;
      var ky = height / this.ue_1;
      this.ce_1 = this.ce_1 * kx;
      this.ee_1 = this.ee_1 * kx;
      this.de_1 = this.de_1 * ky;
      this.fe_1 = this.fe_1 * ky;
    }
    this.te_1 = width;
    this.ue_1 = height;
    if (this.ee_1 <= 1.0) {
      this.ee_1 = this.te_1;
      this.fe_1 = this.ue_1;
    }
    aim(this);
    this.vg_1 = this.yg_1;
    this.wg_1 = this.zg_1;
    this.xg_1 = this.ah_1;
  };
  protoOf(Scene).jn = function (px, py, height) {
    place(this, this.vg_1, this.wg_1, this.xg_1);
    // Inline function 'kotlin.math.tan' call
    var x = 21.0 * 0.017453292 / 2;
    var t = Math.tan(x);
    var a = (px / this.te_1 * 2 - 1) * t * this.te_1 / this.ue_1;
    var b = (1 - py / this.ue_1 * 2) * t;
    var dx = this.pg_1[0] * a + this.pg_1[1] * b - this.pg_1[2];
    var dy = this.pg_1[4] * a + this.pg_1[5] * b - this.pg_1[6];
    var dz = this.pg_1[8] * a + this.pg_1[9] * b - this.pg_1[10];
    var k = (height - this.bh_1[1]) / dy;
    // Inline function 'kotlin.floatArrayOf' call
    return new Float32Array([this.bh_1[0] + dx * k, this.bh_1[2] + dz * k]);
  };
  protoOf(Scene).u13 = function (raw) {
    var mark = Monotonic_instance.g7();
    // Inline function 'kotlin.math.min' call
    var r = Math.min(raw, 0.1);
    var tmp = this;
    var tmp_0;
    // Inline function 'kotlin.math.abs' call
    var x = r - this.fh_1;
    if (Math.abs(x) < this.fh_1 * 0.6) {
      tmp_0 = this.fh_1 + (r - this.fh_1) * 0.12;
    } else {
      tmp_0 = r;
    }
    tmp.fh_1 = tmp_0;
    var tmp_1;
    if (this.je_1) {
      tmp_1 = 0.0;
    } else {
      // Inline function 'kotlin.math.min' call
      var a = this.fh_1;
      tmp_1 = Math.min(a, 0.05);
    }
    var dt = tmp_1;
    var _unary__edvuaz = this.hh_1;
    this.hh_1 = _unary__edvuaz + 1 | 0;
    this.gh_1[_unary__edvuaz] = raw * 1000;
    if (this.hh_1 === this.gh_1.length) {
      this.hh_1 = 0;
      var s = sortedArray(this.gh_1);
      var tmp_2 = this;
      // Inline function 'kotlin.floatArrayOf' call
      tmp_2.jh_1 = new Float32Array([average(s), s[285], s[297], this.ih_1 / 300]);
      this.ih_1 = 0.0;
      var tmp0_safe_receiver = this.kh_1;
      if (tmp0_safe_receiver == null)
        null;
      else
        tmp0_safe_receiver(this.jh_1);
    }
    this.ve_1 = this.ve_1 + dt;
    this.pe_1 = this.pe_1 - r;
    if (this.pe_1 <= 0.0) {
      this.m13();
    }
    var p = this.yd_1;
    if (p == null) {
      this.vd_1.kx(this.te_1, this.ue_1, 0.75, 0.9, 0.96);
      this.xd_1(dt);
      return Unit_instance;
    }
    var steps = dt > 0.026 ? 2 : 1;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < steps)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.yd_1 === p) {
          p.v13(dt / steps);
          this.be_1.wv(p.yk());
          this.xd_1(dt / steps);
          p.yk().xk_1 = 0;
        }
      }
       while (inductionVariable < steps);
    this.be_1.xv(dt, p.qz());
    // Inline function 'kotlin.math.exp' call
    var x_0 = -dt * 5.0;
    var e = 1 - Math.exp(x_0);
    this.vg_1 = this.vg_1 + (this.yg_1 - this.vg_1) * e;
    this.wg_1 = this.wg_1 + (this.zg_1 - this.wg_1) * e;
    this.xg_1 = this.xg_1 + (this.ah_1 - this.xg_1) * e;
    if (this.ae_1) {
      this.ae_1 = false;
      var now = this.zd_1.ys();
      var _iterator__ex2g4s = toList(this.dg_1.c3()).g();
      while (_iterator__ex2g4s.h()) {
        var n = _iterator__ex2g4s.i();
        if (!now.h1(n)) {
          this.vd_1.tx(ensureNotNull(this.dg_1.u3(n)));
        }
      }
      var _iterator__ex2g4s_0 = now.g();
      while (_iterator__ex2g4s_0.h()) {
        var n_0 = _iterator__ex2g4s_0.i();
        // Inline function 'kotlin.collections.contains' call
        // Inline function 'kotlin.collections.containsKey' call
        var this_0 = this.dg_1;
        if (!(isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).m1(n_0)) {
          var tmp0 = this.dg_1;
          // Inline function 'kotlin.collections.set' call
          var value = this.vd_1.ox(n_0, startsWith(n_0, 'art/side') || startsWith(n_0, 'art/open'));
          tmp0.d3(n_0, value);
        }
      }
      var tmp_3 = this;
      var tmp_4 = this.yd_1;
      var tmp1_safe_receiver = tmp_4 instanceof LotPlay ? tmp_4 : null;
      var tmp_5;
      if (tmp1_safe_receiver == null) {
        tmp_5 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_5 = Floor_getInstance().au(this.zd_1.ks_1, tmp1_safe_receiver.jc_1, tmp1_safe_receiver.kc_1, wide(this, this.te_1, this.ue_1));
      }
      var tmp2_elvis_lhs = tmp_5;
      tmp_3.qf_1 = tmp2_elvis_lhs == null ? emptyList() : tmp2_elvis_lhs;
      var tmp3_safe_receiver = ensureNotNull(this.yd_1).sz();
      if (tmp3_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        var _destruct__k2r9zo = Companion_getInstance_15().um(tmp3_safe_receiver.py_1);
        var f = _destruct__k2r9zo.s9();
        var turned = _destruct__k2r9zo.t9();
        this.jg_1 = turned;
        if (!(f === this.ig_1)) {
          this.ig_1 = f;
          if (this.hg_1 >= 0) {
            this.vd_1.tx(this.hg_1);
          }
          this.hg_1 = this.vd_1.px(f);
        }
      }
    }
    var tmp_6;
    var tmp5_safe_receiver = this.kf_1;
    if (!((tmp5_safe_receiver == null ? null : tmp5_safe_receiver.ez_1) === this.le_1)) {
      tmp_6 = this.kf_1 == null || this.ke_1(this.le_1);
    } else {
      tmp_6 = false;
    }
    if (tmp_6) {
      var tmp4_safe_receiver = this.kf_1;
      if (tmp4_safe_receiver == null)
        null;
      else {
        tmp4_safe_receiver.dy();
      }
      this.kf_1 = new Set(this, this.le_1);
    }
    fill_2(this, ensureNotNull(this.yd_1));
    send(this);
    draw_0(this, ensureNotNull(this.yd_1));
    var tmp_7 = this;
    var tmp_8 = this.ih_1;
    // Inline function 'kotlin.Long.div' call
    var this_1 = _Duration___get_inWholeMicroseconds__impl__8oe8vv(ValueTimeMark__elapsedNow_impl_eonqvs(mark));
    tmp_7.ih_1 = tmp_8 + toNumber(this_1) / 1000.0;
  };
  protoOf(Scene).nn = function () {
    var tmp0 = this.te_1;
    // Inline function 'kotlin.math.min' call
    var b = this.ue_1;
    return Math.min(tmp0, b) * 0.012;
  };
  protoOf(Scene).xj = function (x, y, p) {
    place(this, this.vg_1, this.wg_1, this.xg_1);
    toScreen(this, p.c12(0.0), p.d12(0.0), p.e12(0.0));
    var ox = this.eh_1[0];
    var oy = this.eh_1[1];
    toScreen(this, p.c12(64), p.d12(0.0), p.e12(0.0));
    var kx = (this.eh_1[0] - ox) / 64;
    toScreen(this, p.c12(0.0), p.d12(80), p.e12(80));
    var ky = (this.eh_1[1] - oy) / 80;
    // Inline function 'kotlin.floatArrayOf' call
    return new Float32Array([(x - ox) / kx, (y - oy) / ky]);
  };
  function parts(fleet) {
    _init_properties_Scene_kt__amsuee();
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0 = get_SIZES();
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      // Inline function 'kotlin.collections.map' call
      var this_0 = listOf_0(['shut', 'lo', 'rim', 'load']);
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s_0 = this_0.g();
      while (_iterator__ex2g4s_0.h()) {
        var item = _iterator__ex2g4s_0.i();
        var tmp$ret$5 = fleet + '_' + element + '_' + item;
        destination_0.f(tmp$ret$5);
      }
      var list = plus(destination_0, fleet === 'tank' ? listOf('tank_' + element + '_glass') : emptyList());
      addAll(destination, list);
    }
    return destination;
  }
  var properties_initialized_Scene_kt_8ymtvo;
  function _init_properties_Scene_kt__amsuee() {
    if (!properties_initialized_Scene_kt_8ymtvo) {
      properties_initialized_Scene_kt_8ymtvo = true;
      FLEETS = listOf_0(['beach', 'tip', 'tank', 'rail', 'boat', 'dune']);
      SIZES = listOf_0(['s', 'm', 'l']);
      BASICS = listOf_0(['arrow', 'heli', 'rotor', 'depot']);
      // Inline function 'kotlin.floatArrayOf' call
      ARROW = new Float32Array([0.12, 0.86, 1.64, 0.8, 0.8, 0.8]);
    }
  }
  function Board_init_$Init$(lanes, slots, $this) {
    slots = slots === VOID ? lanes.w13_1.do() : slots;
    var tmp = 0;
    var tmp_0 = lanes.x13_1;
    var tmp_1 = new Int32Array(tmp_0);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      tmp_1[tmp_2] = lanes.w13_1.cc_1.o(tmp_2).am_1;
      tmp = tmp + 1 | 0;
    }
    var tmp_3 = booleanArray(lanes.x13_1);
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_4 = lanes.z13_1.slice();
    var tmp_5 = Sand_init_$Create$(lanes.w13_1.ec_1);
    var tmp_6 = new Int32Array(12);
    var tmp_7 = new Int32Array(12);
    var tmp_8 = booleanArray(12);
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$3 = lanes.w13_1.a14().slice();
    Board.call($this, lanes, tmp_1, tmp_3, tmp_4, tmp_5, tmp_6, tmp_7, tmp_8, tmp$ret$3);
    $this.pd_1 = slots;
    return $this;
  }
  function Board_init_$Create$(lanes, slots) {
    return Board_init_$Init$(lanes, slots, objectCreate(protoOf(Board)));
  }
  function clear_0($this, i) {
    return !$this.id_1[i] && $this.jd_1[i] === 0 && $this.cl(i);
  }
  function leave($this, i, vip) {
    $this.id_1[i] = true;
    $this.rd_1 = $this.rd_1 + 1 | 0;
    var indexedObject = $this.gd_1.y13_1[i];
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var j = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var _array__4zh2yp = $this.jd_1;
      _array__4zh2yp[j] = _array__4zh2yp[j] - 1 | 0;
    }
    $this.ld_1[$this.qd_1] = i;
    $this.md_1[$this.qd_1] = $this.od_1[i];
    $this.nd_1[$this.qd_1] = vip;
    $this.qd_1 = $this.qd_1 + 1 | 0;
  }
  function Board(lanes, color, gone, waits, sand, parked, need, lift, load) {
    this.gd_1 = lanes;
    this.hd_1 = color;
    this.id_1 = gone;
    this.jd_1 = waits;
    this.kd_1 = sand;
    this.ld_1 = parked;
    this.md_1 = need;
    this.nd_1 = lift;
    this.od_1 = load;
    this.pd_1 = 0;
    this.qd_1 = 0;
    this.rd_1 = 0;
    this.sd_1 = new Int32Array(12);
  }
  protoOf(Board).b14 = function () {
    return this.gd_1.w13_1;
  };
  protoOf(Board).nk = function () {
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = this.hd_1.slice();
    var tmp_0 = copyOf_2(this.id_1);
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = this.jd_1.slice();
    var tmp_2 = this.kd_1.nk();
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_3 = this.ld_1.slice();
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_4 = this.md_1.slice();
    var tmp_5 = copyOf_2(this.nd_1);
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$8 = this.od_1.slice();
    // Inline function 'kotlin.also' call
    var this_0 = new Board(this.gd_1, tmp, tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, tmp$ret$8);
    this_0.pd_1 = this.pd_1;
    this_0.qd_1 = this.qd_1;
    this_0.rd_1 = this.rd_1;
    return this_0;
  };
  protoOf(Board).ek = function () {
    var tmp0 = until(0, this.qd_1);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var inductionVariable = tmp0.y8_1;
      var last = tmp0.z8_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = element;
          if (this.nd_1[it]) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
        }
         while (!(element === last));
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(Board).i14 = function () {
    return this.qd_1 - (this.ek() ? 1 : 0) | 0;
  };
  protoOf(Board).td = function () {
    return this.rd_1 === this.gd_1.x13_1 && this.qd_1 === 0;
  };
  protoOf(Board).dl = function () {
    return this.i14() >= this.pd_1;
  };
  protoOf(Board).ud = function () {
    var tmp;
    if (!this.td()) {
      var tmp_0;
      if (this.dl()) {
        tmp_0 = true;
      } else {
        var tmp0 = until(0, this.gd_1.x13_1);
        var tmp$ret$0;
        $l$block_0: {
          // Inline function 'kotlin.collections.none' call
          var tmp_1;
          if (isInterface(tmp0, Collection)) {
            tmp_1 = tmp0.p();
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
          var inductionVariable = tmp0.y8_1;
          var last = tmp0.z8_1;
          if (inductionVariable <= last)
            do {
              var element = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              var p0 = element;
              if (this.j14(p0)) {
                tmp$ret$0 = false;
                break $l$block_0;
              }
            }
             while (!(element === last));
          tmp$ret$0 = true;
        }
        tmp_0 = tmp$ret$0;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Board).cl = function (i) {
    return this.rd_1 >= this.b14().cc_1.o(i).cm_1;
  };
  protoOf(Board).k14 = function (i) {
    return this.b14().cc_1.o(i).fm_1;
  };
  protoOf(Board).l14 = function (i) {
    var tmp;
    if (clear_0(this, i)) {
      // Inline function 'kotlin.let' call
      var it = this.k14(i);
      tmp = it < 0 || this.id_1[it] || clear_0(this, it);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Board).m14 = function (i) {
    return this.k14(i) >= 0 && !this.id_1[this.k14(i)] ? 2 : 1;
  };
  protoOf(Board).n14 = function (i) {
    return (this.i14() + this.m14(i) | 0) <= this.pd_1;
  };
  protoOf(Board).j14 = function (i) {
    return this.l14(i) && this.n14(i);
  };
  protoOf(Board).bl = function (i) {
    var tmp;
    if (!this.id_1[i]) {
      // Inline function 'kotlin.let' call
      var it = this.b14().cc_1.o(i).bm_1;
      tmp = it < 0 || this.id_1[it];
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Board).vl = function (i, log) {
    if (!this.j14(i))
      return false;
    var m = this.k14(i);
    leave(this, i, false);
    if (m >= 0 && !this.id_1[m]) {
      leave(this, m, false);
    }
    this.o14(log);
    return true;
  };
  protoOf(Board).p14 = function (i, log, $super) {
    log = log === VOID ? null : log;
    return $super === VOID ? this.vl(i, log) : $super.vl.call(this, i, log);
  };
  protoOf(Board).ul = function (i, log) {
    if (!this.bl(i) || this.ek())
      return false;
    leave(this, i, true);
    this.o14(log);
    return true;
  };
  protoOf(Board).o14 = function (log) {
    var inductionVariable = 0;
    var last = this.qd_1;
    if (inductionVariable < last)
      do {
        var p = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.sd_1[p] = this.hd_1[this.ld_1[p]];
      }
       while (inductionVariable < last);
    drain(this.kd_1, this.qd_1, this.sd_1, this.md_1, log, this.ld_1);
    var k = 0;
    var inductionVariable_0 = 0;
    var last_0 = this.qd_1;
    if (inductionVariable_0 < last_0)
      do {
        var p_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (this.md_1[p_0] > 0) {
          this.ld_1[k] = this.ld_1[p_0];
          this.md_1[k] = this.md_1[p_0];
          this.nd_1[k] = this.nd_1[p_0];
          k = k + 1 | 0;
        }
      }
       while (inductionVariable_0 < last_0);
    this.qd_1 = k;
  };
  protoOf(Board).tl = function (vehicles, log) {
    var tmp = 0;
    // Inline function 'kotlin.math.min' call
    var b = this.qd_1;
    var tmp_0 = Math.min(vehicles, b);
    var tmp_1 = new Int32Array(tmp_0);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      tmp_1[tmp_2] = this.ld_1[tmp_2];
      tmp = tmp + 1 | 0;
    }
    var done = tmp_1;
    var inductionVariable = 0;
    var last = done.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var p = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var c = this.hd_1[this.ld_1[p]];
        var y = 0;
        while (this.md_1[p] > 0 && y < 45) {
          var any = false;
          var indexedObject = Companion_getInstance_24().s14_1;
          var inductionVariable_0 = 0;
          var last_0 = indexedObject.length;
          while (inductionVariable_0 < last_0) {
            var x = indexedObject[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (this.md_1[p] > 0 && y < this.kd_1.e14_1[x] && this.kd_1.t11(x, y) === c) {
              this.kd_1.t14(x, y);
              var _array__4zh2yp = this.md_1;
              _array__4zh2yp[p] = _array__4zh2yp[p] - 1 | 0;
              any = true;
              if (log == null)
                null;
              else {
                log.w14(x, y, this.ld_1[p]);
              }
            }
          }
          if (any) {
            if (log == null)
              null;
            else {
              log.x14();
            }
          } else {
            y = y + 1 | 0;
          }
        }
      }
       while (inductionVariable <= last);
    this.o14(log);
    return done;
  };
  protoOf(Board).y14 = function () {
    return this.qd_1 > 0;
  };
  function Lanes(level) {
    this.w13_1 = level;
    this.x13_1 = this.w13_1.cc_1.j();
    this.z13_1 = new Int32Array(this.x13_1);
    var v = this.w13_1.cc_1;
    var tmp = 0;
    var tmp_0 = this.x13_1;
    var tmp_1 = new Int32Array(tmp_0);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      var r = tmp_2;
      while (v.o(r).bm_1 >= 0)
        r = v.o(r).bm_1;
      tmp_1[tmp_2] = r;
      tmp = tmp + 1 | 0;
    }
    var bay = tmp_1;
    var tmp_3 = 0;
    var tmp_4 = this.x13_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_5 = Array(tmp_4);
    while (tmp_3 < tmp_4) {
      tmp_5[tmp_3] = ArrayList_init_$Create$();
      tmp_3 = tmp_3 + 1 | 0;
    }
    var out = tmp_5;
    var inductionVariable = 0;
    var last = this.x13_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        var last_0 = this.x13_1;
        if (inductionVariable_0 < last_0)
          do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (!(i === j) && !(bay[i] === bay[j]) && blockedBy(v.o(i), v.o(j))) {
              out[j].f(i);
              var _array__4zh2yp = this.z13_1;
              _array__4zh2yp[i] = _array__4zh2yp[i] + 1 | 0;
            }
          }
           while (inductionVariable_0 < last_0);
      }
       while (inductionVariable < last);
    var inductionVariable_1 = 0;
    var last_1 = this.x13_1;
    if (inductionVariable_1 < last_1)
      do {
        var i_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        if (v.o(i_0).bm_1 >= 0) {
          out[v.o(i_0).bm_1].f(i_0);
          var _array__4zh2yp_0 = this.z13_1;
          _array__4zh2yp_0[i_0] = _array__4zh2yp_0[i_0] + 1 | 0;
        }
      }
       while (inductionVariable_1 < last_1);
    var inductionVariable_2 = 0;
    var last_2 = this.x13_1;
    if (inductionVariable_2 < last_2)
      do {
        var i_1 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        if (v.o(i_1).em_1 >= 0) {
          out[v.o(i_1).em_1].f(i_1);
          var _array__4zh2yp_1 = this.z13_1;
          _array__4zh2yp_1[i_1] = _array__4zh2yp_1[i_1] + 1 | 0;
        }
      }
       while (inductionVariable_2 < last_2);
    var tmp_6 = this;
    var tmp_7 = 0;
    var tmp_8 = this.x13_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_9 = Array(tmp_8);
    while (tmp_7 < tmp_8) {
      var tmp_10 = tmp_7;
      tmp_9[tmp_10] = toIntArray(out[tmp_10]);
      tmp_7 = tmp_7 + 1 | 0;
    }
    tmp_6.y13_1 = tmp_9;
  }
  function drain(sand, n, tint, need, log, id) {
    log = log === VOID ? null : log;
    id = id === VOID ? tint : id;
    var busy = new Int32Array(64);
    var beat = 0;
    while (true) {
      var moved = false;
      beat = beat + 1 | 0;
      var inductionVariable = 0;
      if (inductionVariable < n)
        $l$loop: do {
          var p = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var c = tint[p];
          if (need[p] === 0 || sand.f14_1[c] === 0)
            continue $l$loop;
          var indexedObject = Companion_getInstance_24().s14_1;
          var inductionVariable_0 = 0;
          var last = indexedObject.length;
          $l$loop_0: while (inductionVariable_0 < last) {
            var x = indexedObject[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (!(busy[x] === beat) && sand.a15(x) === c) {
              sand.z14(x);
              busy[x] = beat;
              if (log == null)
                null;
              else {
                log.w14(x, 0, id[p]);
              }
              moved = true;
              need[p] = need[p] - 1 | 0;
              if (need[p] === 0)
                break $l$loop_0;
            }
          }
        }
         while (inductionVariable < n);
      if (sand.b15(log))
        moved = true;
      if (!moved)
        return Unit_instance;
      if (log == null)
        null;
      else {
        log.x14();
      }
    }
  }
  function sam$kotlin_Comparator$0_0(function_0) {
    this.c15_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_0).b7 = function (a, b) {
    return this.c15_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
    return this.b7(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).b2 = function () {
    return this.c15_1;
  };
  protoOf(sam$kotlin_Comparator$0_0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.b2(), other.b2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_0).hashCode = function () {
    return hashCode_0(this.b2());
  };
  function Bots$solve$Node(b, from, move, score) {
    this.d15_1 = b;
    this.e15_1 = from;
    this.f15_1 = move;
    this.g15_1 = score;
  }
  function Bots$solve$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.g15_1;
    var tmp$ret$2 = a.g15_1;
    return compareValues(tmp, tmp$ret$2);
  }
  function shuffle$take(n, $b, before, loads, from) {
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $b.hd_1[i] = before[from[i]];
        $b.od_1[i] = loads[from[i]];
      }
       while (inductionVariable < n);
  }
  function Bots() {
    this.qh_1 = 7;
  }
  protoOf(Bots).h15 = function (b, r, noise) {
    var best = -1;
    var top = -1.0E9;
    var inductionVariable = 0;
    var last = b.gd_1.x13_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (b.j14(i)) {
          var c = b.nk();
          c.p14(i);
          var s = this.i15(c) + r.pv() * noise;
          if (s > top) {
            top = s;
            best = i;
          }
        }
      }
       while (inductionVariable < last);
    return best;
  };
  protoOf(Bots).rh = function (b, r, noise, $super) {
    noise = noise === VOID ? 0.4 : noise;
    return $super === VOID ? this.h15(b, r, noise) : $super.h15.call(this, b, r, noise);
  };
  protoOf(Bots).i15 = function (b) {
    if (b.td())
      return 1000000.0;
    if (b.dl() || b.ud())
      return -1000000.0 + b.rd_1;
    var s = 0.0;
    var sand = b.kd_1;
    var inductionVariable = 0;
    var last = b.qd_1;
    if (inductionVariable < last)
      do {
        var p = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var c = b.hd_1[b.ld_1[p]];
        var want = b.md_1[p];
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < p)
          do {
            var q = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (b.hd_1[b.ld_1[q]] === c)
              want = want + b.md_1[q] | 0;
          }
           while (inductionVariable_0 < p);
        var y = 0;
        while (want > 0 && y < 45) {
          var inductionVariable_1 = 0;
          if (inductionVariable_1 < 64)
            do {
              var x = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              if (y < sand.e14_1[x] && sand.t11(x, y) === c) {
                want = want - 1 | 0;
              }
            }
             while (inductionVariable_1 < 64);
          y = y + 1 | 0;
        }
        var tmp = s;
        // Inline function 'kotlin.math.min' call
        var a = y / 9.0;
        s = tmp - (1.0 + Math.min(a, 4.0) * 1.3);
      }
       while (inductionVariable < last);
    s = s - 0.22 * b.i14() * b.i14();
    var seen = booleanArray(10);
    var open = 0;
    var inductionVariable_2 = 0;
    var last_0 = b.gd_1.x13_1;
    if (inductionVariable_2 < last_0)
      do {
        var i = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        if (b.l14(i)) {
          seen[b.hd_1[i]] = true;
          open = open + 1 | 0;
        }
      }
       while (inductionVariable_2 < last_0);
    var ready = 0;
    var inductionVariable_3 = 0;
    if (inductionVariable_3 < 10)
      do {
        var c_0 = inductionVariable_3;
        inductionVariable_3 = inductionVariable_3 + 1 | 0;
        if (seen[c_0])
          ready = ready + sand.f14_1[c_0] | 0;
      }
       while (inductionVariable_3 < 10);
    var tmp_0 = s + 1.6 * ready / 64;
    // Inline function 'kotlin.math.min' call
    var a_0 = open;
    return tmp_0 + 0.04 * Math.min(a_0, 14);
  };
  protoOf(Bots).j15 = function (start, width) {
    if (start.td())
      return new Int32Array(0);
    var beam = listOf(new Bots$solve$Node(start, null, -1, 0.0));
    // Inline function 'kotlin.repeat' call
    var times = start.gd_1.x13_1 - start.rd_1 | 0;
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var next = ArrayList_init_$Create$_0(imul(beam.j(), 8));
        var seen = HashSet_init_$Create$();
        var _iterator__ex2g4s = beam.g();
        while (_iterator__ex2g4s.h()) {
          var node = _iterator__ex2g4s.i();
          var inductionVariable_0 = 0;
          var last = start.gd_1.x13_1;
          if (inductionVariable_0 < last)
            $l$loop: do {
              var i = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              if (node.d15_1.j14(i)) {
                var c = node.d15_1.nk();
                c.p14(i);
                var h = new Long(-27, 262143);
                var inductionVariable_1 = 0;
                var last_0 = c.id_1.length - 1 | 0;
                if (inductionVariable_1 <= last_0)
                  do {
                    var g = inductionVariable_1;
                    inductionVariable_1 = inductionVariable_1 + 1 | 0;
                    if (c.id_1[g]) {
                      // Inline function 'kotlin.Long.times' call
                      var this_0 = h;
                      // Inline function 'kotlin.Long.plus' call
                      var this_1 = multiply(this_0, fromInt(31));
                      h = add(this_1, fromInt(g));
                    }
                  }
                   while (inductionVariable_1 <= last_0);
                var inductionVariable_2 = 0;
                var last_1 = c.qd_1;
                if (inductionVariable_2 < last_1)
                  do {
                    var p = inductionVariable_2;
                    inductionVariable_2 = inductionVariable_2 + 1 | 0;
                    // Inline function 'kotlin.Long.times' call
                    var this_2 = h;
                    var tmp$ret$4 = multiply(this_2, fromInt(131));
                    var tmp0 = add(tmp$ret$4, multiply(numberToLong(c.ld_1[p]), new Long(7, 0)));
                    // Inline function 'kotlin.Long.plus' call
                    var other = c.md_1[p];
                    h = add(tmp0, fromInt(other));
                  }
                   while (inductionVariable_2 < last_1);
                if (!seen.f(h))
                  continue $l$loop;
                if (c.td()) {
                  var path = ArrayList_init_$Create$();
                  path.f(i);
                  var n = node;
                  while (!(n == null) && n.f15_1 >= 0) {
                    path.f(n.f15_1);
                    n = n.e15_1;
                  }
                  return toIntArray(reversed_0(path));
                }
                if (!c.ud()) {
                  next.f(new Bots$solve$Node(c, node, i, Bots_instance.i15(c)));
                }
              }
            }
             while (inductionVariable_0 < last);
        }
        if (next.p())
          return null;
        // Inline function 'kotlin.collections.sortByDescending' call
        if (next.j() > 1) {
          // Inline function 'kotlin.comparisons.compareByDescending' call
          var tmp = Bots$solve$lambda;
          var tmp$ret$7 = new sam$kotlin_Comparator$0_0(tmp);
          sortWith_0(next, tmp$ret$7);
        }
        beam = next.j() > width ? toList(next.t2(0, width)) : next;
      }
       while (inductionVariable < times);
    return null;
  };
  protoOf(Bots).km = function (b) {
    var tmp0_safe_receiver = this.j15(b, 40);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : firstOrNull(tmp0_safe_receiver);
    var tmp;
    if (tmp1_elvis_lhs == null) {
      var tmp2_safe_receiver = this.j15(b, 160);
      tmp = tmp2_safe_receiver == null ? null : firstOrNull(tmp2_safe_receiver);
    } else {
      tmp = tmp1_elvis_lhs;
    }
    var tmp3_elvis_lhs = tmp;
    return tmp3_elvis_lhs == null ? this.h15(b, new SplittableRandom(new Long(1, 0)), 0.0) : tmp3_elvis_lhs;
  };
  protoOf(Bots).sl = function (b, seed) {
    var r = Random_0(seed);
    var best = null;
    var top = -1.0E9;
    var n = b.gd_1.x13_1;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var before = b.hd_1.slice();
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var loads = b.od_1.slice();
    // Inline function 'kotlin.collections.map' call
    var this_0 = get_entries_0();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = until(0, n);
      // Inline function 'kotlin.collections.filterTo' call
      var destination_0 = ArrayList_init_$Create$();
      var inductionVariable = tmp0.y8_1;
      var last = tmp0.z8_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = element;
          if (!b.id_1[it] && b.b14().cc_1.o(it).zl_1.equals(item)) {
            destination_0.f(element);
          }
        }
         while (!(element === last));
      destination.f(destination_0);
    }
    var groups = destination;
    // Inline function 'kotlin.repeat' call
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < 60)
      do {
        var index = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var tmp = 0;
        var tmp_0 = new Int32Array(n);
        while (tmp < n) {
          var tmp_1 = tmp;
          tmp_0[tmp_1] = tmp_1;
          tmp = tmp + 1 | 0;
        }
        var from = tmp_0;
        var _iterator__ex2g4s_0 = groups.g();
        while (_iterator__ex2g4s_0.h()) {
          var g = _iterator__ex2g4s_0.i();
          var c = shuffled(g, r);
          // Inline function 'kotlin.collections.forEachIndexed' call
          var index_0 = 0;
          var _iterator__ex2g4s_1 = g.g();
          while (_iterator__ex2g4s_1.h()) {
            var item_0 = _iterator__ex2g4s_1.i();
            var _unary__edvuaz = index_0;
            index_0 = _unary__edvuaz + 1 | 0;
            var k = checkIndexOverflow(_unary__edvuaz);
            from[item_0] = c.o(k);
          }
        }
        shuffle$take(n, b, before, loads, from);
        var s = Bots_instance.i15(b);
        if (s > top && (index < 12 || best == null || !(Bots_instance.j15(b, 6) == null))) {
          top = s;
          best = from;
        }
      }
       while (inductionVariable_0 < 60);
    var tmp0_elvis_lhs = best;
    var tmp_2;
    if (tmp0_elvis_lhs == null) {
      var tmp_3 = 0;
      var tmp_4 = new Int32Array(n);
      while (tmp_3 < n) {
        var tmp_5 = tmp_3;
        tmp_4[tmp_5] = tmp_5;
        tmp_3 = tmp_3 + 1 | 0;
      }
      tmp_2 = tmp_4;
    } else {
      tmp_2 = tmp0_elvis_lhs;
    }
    shuffle$take(n, b, before, loads, tmp_2);
    return !(best == null);
  };
  var Bots_instance;
  function Bots_getInstance() {
    return Bots_instance;
  }
  var static_init_called_6;
  function static_init_6() {
    if (static_init_called_6)
      return Unit_instance;
    static_init_called_6 = true;
    Trip_COME_instance = new Trip('COME', 0);
    Trip_STAND_instance = new Trip('STAND', 1);
    Trip_LEAVE_instance = new Trip('LEAVE', 2);
    Trip_AWAY_instance = new Trip('AWAY', 3);
  }
  var Trip_COME_instance;
  var Trip_STAND_instance;
  var Trip_LEAVE_instance;
  var Trip_AWAY_instance;
  function Trip(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function arrive($this) {
    var inductionVariable = 0;
    if (inductionVariable < 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if ($this.oi_1.jk_1[i] >= 0) {
          $this.zi_1[i] = Trip_COME_getInstance();
          $this.aj_1[i] = -0.09 * i;
          var c = $this.wi_1.o(i);
          var l = get_LOADS().o($this.oi_1.jk_1[i]);
          c.uz_1 = l.w11_1.j() < 3 ? Size_CAR_getInstance() : l.w11_1.j() === 3 ? Size_VAN_getInstance() : Size_BUS_getInstance();
          c.vz_1 = $this.oi_1.kk_1[i];
          c.c10_1 = 1.16;
          c.d10_1 = 1.0;
          c.e10_1 = 1.0;
          c.yz_1 = 19.0;
          c.u10_1 = true;
        }
      }
       while (inductionVariable < 3);
  }
  function drive($this, dt) {
    var inductionVariable = 0;
    if (inductionVariable < 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var c = $this.wi_1.o(i);
        var _array__4zh2yp = $this.aj_1;
        _array__4zh2yp[i] = _array__4zh2yp[i] + dt;
        var t = $this.aj_1[i];
        switch ($this.zi_1[i].s1_1) {
          case 0:
            var u = coerceIn_0(t / 0.62, 0.0, 1.0);
            c.yz_1 = 19.0 + (0.5 - 19.0) * (1 - (1 - u) * (1 - u) * (1 - u));
            if (u >= 1.0) {
              $this.zi_1[i] = Trip_STAND_getInstance();
              c.k15(-1.4);
              $this.vi_1.l15(Cue_DOCK_getInstance(), c.wz_1, 0.2, c.yz_1, c.vz_1);
            }

            break;
          case 2:
            // Inline function 'kotlin.math.max' call

            var b = t - 0.1;
            var u_0 = Math.max(0.0, b);
            c.yz_1 = 0.5 + u_0 * u_0 * 34.0;
            if (c.yz_1 > 19.0) {
              $this.zi_1[i] = Trip_AWAY_getInstance();
              c.u10_1 = false;
            }

            break;
          default:
            break;
        }
        c.wz_1 = Companion_instance_17.m15(i);
        c.e10_1 = $this.oi_1.jk_1[i] >= 0 && !($this.bj_1 === i) ? 1.0 : 0.0;
        c.n15(dt);
      }
       while (inductionVariable < 3);
  }
  function size($this, l) {
    return to(imul(l.x11_1, 8), imul(l.y11_1, 8));
  }
  function hand_1($this, dt) {
    var i = $this.bj_1;
    if (i < 0)
      return Unit_instance;
    var _destruct__k2r9zo = size($this, get_LOADS().o($this.oi_1.jk_1[i]));
    var w = _destruct__k2r9zo.s9();
    var h = _destruct__k2r9zo.t9();
    // Inline function 'kotlin.math.min' call
    var b = dt * ($this.jj_1 ? 11.0 : 24.0);
    var e = Math.min(1.0, b);
    if ($this.hj_1) {
      var sx = $this.a12(i) - w / 2.0;
      var sy = $this.b12(i) - h / 2.0;
      $this.cj_1 = $this.cj_1 + (sx - $this.cj_1) * e;
      $this.dj_1 = $this.dj_1 + (sy - $this.dj_1) * e;
      var tmp = $this;
      // Inline function 'kotlin.math.max' call
      var b_0 = $this.ej_1 - dt * 7.0;
      tmp.ej_1 = Math.max(0.0, b_0);
      var tmp_0;
      if ($this.ej_1 <= 0.0) {
        // Inline function 'kotlin.math.abs' call
        var x = $this.cj_1 - sx;
        var tmp_1 = Math.abs(x);
        // Inline function 'kotlin.math.abs' call
        var x_0 = $this.dj_1 - sy;
        tmp_0 = tmp_1 + Math.abs(x_0) < 1.5;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        $this.bj_1 = -1;
        $this.wi_1.o(i).k15(-1.4);
      }
      return Unit_instance;
    }
    $this.cj_1 = $this.cj_1 + ($this.fj_1 - $this.cj_1) * e;
    $this.dj_1 = $this.dj_1 + ($this.gj_1 - $this.dj_1) * e;
    var tmp_2 = $this;
    // Inline function 'kotlin.math.min' call
    var b_1 = $this.ej_1 + dt * 8.0;
    tmp_2.ej_1 = Math.min(1.0, b_1);
    var tmp_3;
    if ($this.jj_1 && $this.ej_1 >= 1.0) {
      // Inline function 'kotlin.math.abs' call
      var x_1 = $this.cj_1 - $this.fj_1;
      var tmp_4 = Math.abs(x_1);
      // Inline function 'kotlin.math.abs' call
      var x_2 = $this.dj_1 - $this.gj_1;
      tmp_3 = tmp_4 + Math.abs(x_2) < 1.2;
    } else {
      tmp_3 = false;
    }
    if (tmp_3) {
      $this.jj_1 = false;
      if ($this.pn())
        $this.kj_1 = true;
    }
  }
  function sand($this, dt) {
    // Inline function 'kotlin.collections.isNotEmpty' call
    // Inline function 'kotlin.collections.isEmpty' call
    if (!($this.qj_1.length === 0)) {
      $this.rj_1 = $this.rj_1 + dt / 0.34;
      $this.tj_1 = true;
      if ($this.rj_1 >= 1.0) {
        cart($this, $this.qj_1);
        $this.qj_1 = new Int32Array(0);
        $this.rj_1 = 0.0;
      }
      return Unit_instance;
    }
    if (!$this.oi_1.gk_1.p11_1)
      return Unit_instance;
    $this.tj_1 = true;
    var tmp = $this;
    // Inline function 'kotlin.math.min' call
    var a = $this.nj_1 + dt * 104.0;
    tmp.nj_1 = Math.min(a, 6.0);
    while ($this.nj_1 >= 1.0) {
      $this.nj_1 = $this.nj_1 - 1.0;
      var on = $this.oi_1.gk_1.o15();
      var tmp_0;
      $this.oj_1 = $this.oj_1 + 1 | 0;
      if (($this.oj_1 % 6 | 0) === 0) {
        tmp_0 = true;
      } else {
        tmp_0 = !on;
      }
      if (tmp_0) {
        var b = $this.oi_1.gk_1.p15();
        // Inline function 'kotlin.collections.isNotEmpty' call
        // Inline function 'kotlin.collections.isEmpty' call
        if (!(b.length === 0)) {
          $this.qj_1 = b;
          $this.rj_1 = 0.0;
          $this.sj_1 = $this.sj_1 + 1 | 0;
          var m = b[b.length / 2 | 0];
          $this.vi_1.q15(Cue_BAND_getInstance(), 0.0, $this.d12(m / 64 | 0), $this.e12(m / 64 | 0), $this.oi_1.gk_1.t11(m % 64 | 0, m / 64 | 0) - 1 | 0, $this.sj_1);
          return Unit_instance;
        }
      }
      if (!on)
        return Unit_instance;
    }
  }
  function cart($this, s) {
    // Inline function 'kotlin.math.max' call
    var b = s.length / 52 | 0;
    var every = Math.max(1, b);
    var k = 0;
    while (k < s.length) {
      var x = (s[k] % 64 | 0) + 0.5;
      var y = (s[k] / 64 | 0) + 0.5;
      var c = $this.oi_1.gk_1.t11(s[k] % 64 | 0, s[k] / 64 | 0) - 1 | 0;
      if (c >= 0) {
        $this.vi_1.l15(Cue_CARTED_getInstance(), $this.c12(x), $this.d12(y), $this.e12(y) + 0.2, c);
      }
      k = k + every | 0;
    }
    var before = $this.oi_1.gk_1.q11_1;
    $this.oi_1.gk_1.r15(s);
    if (!$this.uj_1) {
      var _receiver__tnumb7 = $this.oi_1;
      _receiver__tnumb7.lk_1 = _receiver__tnumb7.lk_1 + (before - $this.oi_1.gk_1.q11_1 | 0) | 0;
    }
    $this.uj_1 = false;
    $this.tj_1 = true;
  }
  function Companion_17() {
    this.yh_1 = 1.75;
    this.zh_1 = 104.0;
    this.ai_1 = 0.34;
    this.bi_1 = 6.1;
    this.ci_1 = 0.5;
    this.di_1 = 19.0;
    this.ei_1 = 3.6;
    this.fi_1 = 1.16;
    this.gi_1 = 0.56;
    this.hi_1 = -10.0;
    this.ii_1 = 7.0;
  }
  protoOf(Companion_17).m15 = function (i) {
    return (i - 1 | 0) * 6.1;
  };
  protoOf(Companion_17).ji = function (spec, seed, s) {
    var f = split(s, charArrayOf([_Char___init__impl__6a9atx(47)]));
    if (!(f.j() === 4))
      return null;
    var tmp0_elvis_lhs = Companion_instance_22.t15(f.o(3));
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var pit = tmp;
    // Inline function 'kotlin.collections.mapNotNull' call
    var tmp0 = split(f.o(2), charArrayOf([_Char___init__impl__6a9atx(44)]));
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp0_safe_receiver = toIntOrNull(element);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination.f(tmp0_safe_receiver);
      }
    }
    var v = destination;
    if (!(v.j() === 6))
      return null;
    // Inline function 'kotlin.also' call
    var this_0 = new PitGame(spec, seed, pit, false);
    var tmp0_elvis_lhs_0 = toIntOrNull(f.o(0));
    var tmp_0;
    if (tmp0_elvis_lhs_0 == null) {
      return null;
    } else {
      tmp_0 = tmp0_elvis_lhs_0;
    }
    this_0.u15(tmp_0);
    var tmp_1 = this_0;
    var tmp1_elvis_lhs = toIntOrNull(f.o(1));
    var tmp_2;
    if (tmp1_elvis_lhs == null) {
      return null;
    } else {
      tmp_2 = tmp1_elvis_lhs;
    }
    tmp_1.lk_1 = tmp_2;
    var inductionVariable = 0;
    if (inductionVariable < 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.takeIf' call
        var this_1 = v.o(imul(2, i));
        var tmp_3;
        if (-1 <= this_1 ? this_1 < get_LOADS().j() : false) {
          tmp_3 = this_1;
        } else {
          tmp_3 = null;
        }
        var tmp2_elvis_lhs = tmp_3;
        var tmp_4;
        if (tmp2_elvis_lhs == null) {
          return null;
        } else {
          tmp_4 = tmp2_elvis_lhs;
        }
        this_0.jk_1[i] = tmp_4;
        this_0.kk_1[i] = coerceIn(v.o(imul(2, i) + 1 | 0), 0, 9);
      }
       while (inductionVariable < 3);
    if (this_0.w15()) {
      this_0.v15();
    }
    return this_0;
  };
  var Companion_instance_17;
  function Companion_getInstance_17() {
    return Companion_instance_17;
  }
  function DropPlay$write$lambda($c) {
    return function (it) {
      return '' + $c.jk_1[it] + ',' + $c.kk_1[it];
    };
  }
  function Trip_COME_getInstance() {
    static_init_6();
    return Trip_COME_instance;
  }
  function Trip_STAND_getInstance() {
    static_init_6();
    return Trip_STAND_instance;
  }
  function Trip_LEAVE_getInstance() {
    static_init_6();
    return Trip_LEAVE_instance;
  }
  function Trip_AWAY_getInstance() {
    static_init_6();
    return Trip_AWAY_instance;
  }
  function DropPlay(g) {
    this.oi_1 = g;
    var tmp = this;
    // Inline function 'kotlin.math.sin' call
    tmp.pi_1 = Math.sin(0.5061);
    var tmp_0 = this;
    // Inline function 'kotlin.math.cos' call
    tmp_0.qi_1 = Math.cos(0.5061);
    this.ri_1 = 0.29;
    this.si_1 = 1.75 * this.ri_1 * this.pi_1;
    this.ti_1 = -7.5 - 1.75 * this.ri_1 * this.qi_1;
    this.ui_1 = new Grains();
    this.vi_1 = new Cues();
    var tmp_1 = this;
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var list = ArrayList_init_$Create$_0(3);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 3)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.apply' call
        var this_0 = new Car(index, Size_VAN_getInstance(), 0);
        this_0.zz_1 = 3.141592653589793;
        this_0.z10_1 = false;
        this_0.u10_1 = false;
        this_0.wz_1 = Companion_instance_17.m15(index);
        this_0.yz_1 = 19.0;
        list.f(this_0);
      }
       while (inductionVariable < 3);
    tmp_1.wi_1 = list;
    var tmp_2 = this;
    // Inline function 'kotlin.floatArrayOf' call
    tmp_2.xi_1 = new Float32Array([-this.k11() - 0.5, this.e12(80 + 1.5) - (this.d12(80 + 1.5) - 0.9) * 0.554, this.k11() + 0.5, 3.6]);
    var tmp_3 = this;
    // Inline function 'kotlin.floatArrayOf' call
    tmp_3.yi_1 = new Float32Array([this.d12(80 + 1.5), this.e12(80 + 1.5)]);
    var tmp_4 = this;
    var tmp_5 = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_6 = Array(3);
    while (tmp_5 < 3) {
      tmp_6[tmp_5] = Trip_AWAY_getInstance();
      tmp_5 = tmp_5 + 1 | 0;
    }
    tmp_4.zi_1 = tmp_6;
    this.aj_1 = new Float32Array(3);
    arrive(this);
    this.bj_1 = -1;
    this.cj_1 = 0.0;
    this.dj_1 = 0.0;
    this.ej_1 = 0.0;
    this.fj_1 = 0.0;
    this.gj_1 = 0.0;
    this.hj_1 = false;
    this.ij_1 = -1;
    this.jj_1 = false;
    this.kj_1 = false;
    this.lj_1 = -1;
    this.mj_1 = 0;
    this.nj_1 = 0.0;
    this.oj_1 = 0;
    this.pj_1 = true;
    this.qj_1 = new Int32Array(0);
    this.rj_1 = 0.0;
    this.sj_1 = 0;
    this.tj_1 = true;
    this.uj_1 = false;
    this.vj_1 = -1;
    this.wj_1 = false;
  }
  protoOf(DropPlay).ou = function () {
    return this.pi_1;
  };
  protoOf(DropPlay).pu = function () {
    return this.qi_1;
  };
  protoOf(DropPlay).nu = function () {
    return this.ri_1;
  };
  protoOf(DropPlay).k11 = function () {
    return 64 * this.ri_1 / 2;
  };
  protoOf(DropPlay).j11 = function () {
    return 80 * this.ri_1;
  };
  protoOf(DropPlay).sz = function () {
    return null;
  };
  protoOf(DropPlay).h12 = function () {
    return this.ui_1;
  };
  protoOf(DropPlay).yk = function () {
    return this.vi_1;
  };
  protoOf(DropPlay).zk = function () {
    return this.wi_1;
  };
  protoOf(DropPlay).qz = function () {
    return this.xi_1;
  };
  protoOf(DropPlay).rz = function () {
    return this.yi_1;
  };
  protoOf(DropPlay).c12 = function (x) {
    return (x - 64 / 2.0) * this.ri_1;
  };
  protoOf(DropPlay).d12 = function (h) {
    return this.si_1 + h * this.ri_1 * this.pi_1;
  };
  protoOf(DropPlay).e12 = function (h) {
    return this.ti_1 - h * this.ri_1 * this.qi_1;
  };
  protoOf(DropPlay).a12 = function (i) {
    return this.wi_1.o(i).wz_1 / this.ri_1 + 64 / 2.0;
  };
  protoOf(DropPlay).b12 = function (i) {
    return -10.0 - (this.wi_1.o(i).yz_1 - 0.5) * 0.87 / this.ri_1 + this.wi_1.o(i).f10_1 * 0.3 / this.ri_1;
  };
  protoOf(DropPlay).yj = function (x, y) {
    if (y > 1.0)
      return -1;
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.math.floor' call
    var x_0 = (x - 64 / 2.0) * this.ri_1 / 6.1 + 1.5;
    var tmp$ret$2 = Math.floor(x_0);
    var i = numberToInt(tmp$ret$2);
    return (0 <= i ? i < 3 : false) && this.oi_1.jk_1[i] >= 0 && !this.zi_1[i].equals(Trip_LEAVE_getInstance()) ? i : -1;
  };
  protoOf(DropPlay).ak = function (i, x, y) {
    if (this.oi_1.jk_1[i] < 0 || this.td())
      return Unit_instance;
    this.bj_1 = i;
    this.ej_1 = 0.0;
    this.hj_1 = false;
    this.jj_1 = false;
    this.ij_1 = -1;
    var _destruct__k2r9zo = size(this, get_LOADS().o(this.oi_1.jk_1[i]));
    var w = _destruct__k2r9zo.s9();
    var h = _destruct__k2r9zo.t9();
    this.cj_1 = this.a12(i) - w / 2.0;
    this.dj_1 = this.b12(i) - h / 2.0;
    this.zj(x, y);
    this.wi_1.o(i).k15(1.8);
    this.vi_1.l15(Cue_LIFT_OFF_getInstance(), this.wi_1.o(i).wz_1, 1.4, this.wi_1.o(i).yz_1, this.oi_1.kk_1[i]);
  };
  protoOf(DropPlay).zj = function (x, y) {
    if (this.bj_1 < 0 || this.hj_1)
      return Unit_instance;
    var _destruct__k2r9zo = size(this, get_LOADS().o(this.oi_1.jk_1[this.bj_1]));
    var w = _destruct__k2r9zo.s9();
    var h = _destruct__k2r9zo.t9();
    this.fj_1 = coerceIn_0(x - w / 2.0, 0.0, 64 - w | 0);
    var tmp = this;
    var tmp0 = y + 7.0;
    // Inline function 'kotlin.math.min' call
    var b = 80 - h | 0;
    tmp.gj_1 = Math.min(tmp0, b);
  };
  protoOf(DropPlay).f12 = function () {
    return this.bj_1 < 0 || this.hj_1 || this.gj_1 < -2.0 ? -1 : numberToInt(this.fj_1 + 0.5);
  };
  protoOf(DropPlay).pn = function () {
    var i = this.bj_1;
    if (i < 0 || this.hj_1)
      return false;
    var x = this.f12();
    var l = get_LOADS().o(this.oi_1.jk_1[i]);
    var at = x < 0 ? -1 : this.oi_1.gk_1.x15(l, this.oi_1.kk_1[i], x, numberToInt(this.gj_1 + 0.5));
    if (at < 0) {
      this.hj_1 = true;
      return false;
    }
    var _iterator__ex2g4s = l.w11_1.g();
    while (_iterator__ex2g4s.h()) {
      var b = _iterator__ex2g4s.i();
      this.vi_1.q15(Cue_PUFF_getInstance(), this.c12(x + (b.q9_1 + 0.5) * 8), this.d12(at + (b.r9_1 + 0.5) * 8), this.e12(at + (b.r9_1 + 0.5) * 8) + 0.4, this.oi_1.kk_1[i], 0.5);
    }
    this.vi_1.q15(Cue_POUR_getInstance(), this.c12(x + imul(l.x11_1, 8) / 2.0), this.d12(at), this.e12(at), this.oi_1.kk_1[i], l.h12() / 256.0);
    this.oi_1.jk_1[i] = -1;
    this.bj_1 = -1;
    this.zi_1[i] = Trip_LEAVE_getInstance();
    this.aj_1[i] = 0.0;
    this.lj_1 = -1;
    this.sj_1 = 0;
    return true;
  };
  protoOf(DropPlay).rn = function () {
    if (this.bj_1 >= 0) {
      this.hj_1 = true;
      this.jj_1 = false;
    }
  };
  protoOf(DropPlay).el = function (i, x) {
    if (this.oi_1.jk_1[i] < 0)
      return Unit_instance;
    var l = get_LOADS().o(this.oi_1.jk_1[i]);
    var y = this.oi_1.gk_1.g12(l, x);
    if (y < 0)
      return Unit_instance;
    this.ak(i, 0.0, 0.0);
    this.fj_1 = x;
    var tmp = this;
    var tmp0 = y + 14 | 0;
    // Inline function 'kotlin.math.min' call
    var b = 80 - imul(l.y11_1, 8) | 0;
    tmp.gj_1 = Math.min(tmp0, b);
    this.jj_1 = true;
  };
  protoOf(DropPlay).jm = function (i, x) {
    this.lj_1 = i;
    this.mj_1 = x;
  };
  protoOf(DropPlay).xn = function () {
    if (!this.y15())
      return false;
    var s = this.oi_1.gk_1.z15(40);
    // Inline function 'kotlin.collections.isEmpty' call
    if (s.length === 0)
      s = this.oi_1.gk_1.z15(20);
    // Inline function 'kotlin.collections.isEmpty' call
    if (s.length === 0)
      s = this.oi_1.gk_1.z15(0);
    // Inline function 'kotlin.collections.isEmpty' call
    if (s.length === 0)
      return false;
    this.qj_1 = s;
    this.uj_1 = true;
    this.rj_1 = 0.0;
    this.vi_1.l15(Cue_CALL_getInstance(), 0.0, 0.2, this.e12(80 * 0.7), 0);
    return true;
  };
  protoOf(DropPlay).yn = function () {
    if (!this.y15())
      return false;
    var tmp0 = until(0, 10);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.maxByOrNull' call
      var iterator = tmp0.g();
      if (!iterator.h()) {
        tmp$ret$0 = null;
        break $l$block_0;
      }
      var maxElem = iterator.i();
      if (!iterator.h()) {
        tmp$ret$0 = maxElem;
        break $l$block_0;
      }
      var it = maxElem;
      var maxValue = this.oi_1.gk_1.a16(it);
      do {
        var e = iterator.i();
        var v = this.oi_1.gk_1.a16(e);
        if (compareTo_0(maxValue, v) < 0) {
          maxElem = e;
          maxValue = v;
        }
      }
       while (iterator.h());
      tmp$ret$0 = maxElem;
    }
    var tmp0_elvis_lhs = tmp$ret$0;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var c = tmp;
    // Inline function 'kotlin.collections.filter' call
    var tmp0_0 = this.oi_1.gk_1.z15(0);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var inductionVariable = 0;
    var last = tmp0_0.length;
    while (inductionVariable < last) {
      var element = tmp0_0[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (this.oi_1.gk_1.t11(element % 64 | 0, element / 64 | 0) === (c + 1 | 0)) {
        destination.f(element);
      }
    }
    var s = toIntArray(destination);
    // Inline function 'kotlin.collections.isEmpty' call
    if (s.length === 0)
      return false;
    this.qj_1 = s;
    this.rj_1 = 0.0;
    this.vi_1.l15(Cue_CALL_getInstance(), 0.0, 0.2, this.e12(80 * 0.4), c);
    return true;
  };
  protoOf(DropPlay).zn = function () {
    if (!this.y15() || this.bj_1 >= 0)
      return false;
    this.oi_1.v15();
    arrive(this);
    this.vi_1.l15(Cue_SHUFFLE_getInstance());
    this.lj_1 = -1;
    return true;
  };
  protoOf(DropPlay).v13 = function (dt) {
    hand_1(this, dt);
    drive(this, dt);
    sand(this, dt);
    // Inline function 'com.thanhdesign.sandbusbeach.game.Grains.step' call
    var this_0 = this.ui_1;
    var inductionVariable = 0;
    if (inductionVariable < 1400)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this_0.o12_1[i] >= 0.0) {
          var _array__4zh2yp = this_0.o12_1;
          _array__4zh2yp[i] = _array__4zh2yp[i] + dt;
          if (this_0.o12_1[i] >= this_0.p12_1[i] + 0.3) {
            this_0.b16(i);
          }
        }
      }
       while (inductionVariable < 1400);
    var tmp;
    if (this.oi_1.w15() && !this.td()) {
      var tmp0 = this.zi_1;
      var tmp$ret$2;
      $l$block: {
        // Inline function 'kotlin.collections.all' call
        var inductionVariable_0 = 0;
        var last = tmp0.length;
        while (inductionVariable_0 < last) {
          var element = tmp0[inductionVariable_0];
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (!(element.equals(Trip_AWAY_getInstance()) || (element.equals(Trip_LEAVE_getInstance()) && this.wi_1.o(0).yz_1 > 0.5 + 4.7))) {
            tmp$ret$2 = false;
            break $l$block;
          }
        }
        tmp$ret$2 = true;
      }
      tmp = tmp$ret$2;
    } else {
      tmp = false;
    }
    if (tmp) {
      this.oi_1.v15();
      arrive(this);
    }
  };
  protoOf(DropPlay).y15 = function () {
    var tmp;
    if (!this.oi_1.gk_1.p11_1) {
      // Inline function 'kotlin.collections.isEmpty' call
      tmp = this.qj_1.length === 0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(DropPlay).ph = function () {
    var tmp;
    if (this.y15() && this.bj_1 < 0 && !this.oi_1.w15()) {
      var tmp0 = this.zi_1;
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlin.collections.none' call
        var inductionVariable = 0;
        var last = tmp0.length;
        while (inductionVariable < last) {
          var element = tmp0[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          if (element.equals(Trip_COME_getInstance())) {
            tmp$ret$0 = false;
            break $l$block;
          }
        }
        tmp$ret$0 = true;
      }
      tmp = tmp$ret$0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(DropPlay).td = function () {
    return this.oi_1.td();
  };
  protoOf(DropPlay).ud = function () {
    if (!this.ph() || this.td())
      return false;
    var key = imul(imul(this.oi_1.gk_1.q11_1, 31) + this.oi_1.mk_1 | 0, 31) + contentHashCode(this.oi_1.jk_1) | 0;
    if (!(key === this.vj_1)) {
      this.vj_1 = key;
      this.wj_1 = this.oi_1.c16();
    }
    return this.wj_1;
  };
  protoOf(DropPlay).v11 = function () {
    var y = 79;
    while (y >= 0) {
      var inductionVariable = 0;
      if (inductionVariable < 64)
        do {
          var x = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (this.oi_1.gk_1.t11(x, y) > 0)
            return (y + 1.0) / 80;
        }
         while (inductionVariable < 64);
      y = y - 1 | 0;
    }
    return 0.0;
  };
  protoOf(DropPlay).hn = function () {
    var c = this.oi_1.nk();
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = this.qj_1.slice();
    c.gk_1.r15(tmp$ret$0);
    if (!this.uj_1) {
      c.lk_1 = c.lk_1 + this.qj_1.length | 0;
    }
    c.lk_1 = c.lk_1 + c.gk_1.d16() | 0;
    var tmp = '' + c.mk_1 + '/' + c.lk_1 + '/';
    var tmp_0 = until(0, 3);
    return tmp + joinToString_0(tmp_0, ',', VOID, VOID, VOID, VOID, DropPlay$write$lambda(c)) + ('/' + c.gk_1.hn());
  };
  function next($this) {
    $this.ok_1 = add($this.ok_1, new Long(2135587861, -1640531527));
    return $this.ok_1;
  }
  function SplittableRandom(seed) {
    this.ok_1 = seed;
  }
  protoOf(SplittableRandom).pk = function () {
    var z = next(this);
    z = multiply(bitwiseXor(z, shiftRightUnsigned(z, 30)), new Long(484763065, -1084733587));
    z = multiply(bitwiseXor(z, shiftRightUnsigned(z, 27)), new Long(321982955, -1798288965));
    return bitwiseXor(z, shiftRightUnsigned(z, 31));
  };
  protoOf(SplittableRandom).d8 = function () {
    var z = next(this);
    z = multiply(bitwiseXor(z, shiftRightUnsigned(z, 33)), new Long(2039940597, 1655298541));
    return convertToInt(shiftRightUnsigned(multiply(bitwiseXor(z, shiftRightUnsigned(z, 28)), new Long(-930335309, -886779739)), 32));
  };
  protoOf(SplittableRandom).q = function (bound) {
    var r = this.d8();
    var m = bound - 1 | 0;
    if ((bound & m) === 0)
      return r & m;
    var u = r >>> 1 | 0;
    while (true) {
      r = u % bound | 0;
      if (((u + m | 0) - r | 0) >= 0)
        return r;
      u = this.d8() >>> 1 | 0;
    }
  };
  protoOf(SplittableRandom).pv = function () {
    var tmp0 = shiftRightUnsigned(this.pk(), 11);
    // Inline function 'kotlin.Long.times' call
    var other = 1.1102230246251565E-16;
    return toNumber(tmp0) * other;
  };
  protoOf(SplittableRandom).e16 = function () {
    return this.pv();
  };
  function ByteReader(d, at) {
    at = at === VOID ? 0 : at;
    this.f16_1 = d;
    this.g16_1 = at;
  }
  protoOf(ByteReader).h16 = function () {
    var _unary__edvuaz = this.g16_1;
    this.g16_1 = _unary__edvuaz + 1 | 0;
    return this.f16_1[_unary__edvuaz];
  };
  protoOf(ByteReader).i16 = function () {
    var _unary__edvuaz = this.g16_1;
    this.g16_1 = _unary__edvuaz + 1 | 0;
    return this.f16_1[_unary__edvuaz] & 255;
  };
  protoOf(ByteReader).j16 = function () {
    return toShort(this.i16() << 8 | this.i16());
  };
  protoOf(ByteReader).k16 = function () {
    return this.j16() & 65535;
  };
  var static_init_called_7;
  function static_init_7() {
    if (static_init_called_7)
      return Unit_instance;
    static_init_called_7 = true;
    State_LOT_instance = new State('LOT', 0);
    State_WAIT_instance = new State('WAIT', 1);
    State_DRIVE_instance = new State('DRIVE', 2);
    State_DOCKED_instance = new State('DOCKED', 3);
    State_OUT_instance = new State('OUT', 4);
    State_GONE_instance = new State('GONE', 5);
    State_FLY_instance = new State('FLY', 6);
  }
  var State_LOT_instance;
  var State_WAIT_instance;
  var State_DRIVE_instance;
  var State_DOCKED_instance;
  var State_OUT_instance;
  var State_GONE_instance;
  var State_FLY_instance;
  var static_init_called_8;
  function static_init_8() {
    if (static_init_called_8)
      return Unit_instance;
    static_init_called_8 = true;
    Tap_GO_instance = new Tap('GO', 0);
    Tap_BLOCKED_instance = new Tap('BLOCKED', 1);
    Tap_FULL_instance = new Tap('FULL', 2);
    Tap_FROZEN_instance = new Tap('FROZEN', 3);
    Tap_LOCKED_instance = new Tap('LOCKED', 4);
    Tap_PAIR_instance = new Tap('PAIR', 5);
    Tap_NOTHING_instance = new Tap('NOTHING', 6);
  }
  var Tap_GO_instance;
  var Tap_BLOCKED_instance;
  var Tap_FULL_instance;
  var Tap_FROZEN_instance;
  var Tap_LOCKED_instance;
  var Tap_PAIR_instance;
  var Tap_NOTHING_instance;
  function State(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Run() {
    this.l16_1 = State_LOT_getInstance();
    this.m16_1 = -1;
    this.n16_1 = null;
    this.o16_1 = null;
    this.p16_1 = 0;
    this.q16_1 = 0.0;
    this.r16_1 = 0.0;
    this.s16_1 = 0;
    this.t16_1 = 0;
    this.u16_1 = 0;
    this.v16_1 = 0;
    this.w16_1 = 0.0;
    this.x16_1 = -1.0;
    this.y16_1 = -1;
    this.z16_1 = 0.0;
    this.a17_1 = 0.0;
    this.b17_1 = 0.0;
    this.c17_1 = 1.0;
    this.d17_1 = false;
    this.e17_1 = 0.0;
    this.f17_1 = false;
    this.g17_1 = 0.0;
    this.h17_1 = 0.0;
  }
  function Job(log, car, mate) {
    mate = mate === VOID ? -1 : mate;
    this.i17_1 = log;
    this.j17_1 = car;
    this.k17_1 = mate;
    this.l17_1 = 0;
  }
  function onTheWay($this, i) {
    var tmp;
    if (i >= 0) {
      // Inline function 'kotlin.let' call
      var it = $this.uc_1[i].l16_1;
      tmp = it.equals(State_LOT_getInstance()) || it.equals(State_WAIT_getInstance()) || it.equals(State_DRIVE_getInstance()) || it.equals(State_FLY_getInstance());
    } else {
      tmp = false;
    }
    return tmp;
  }
  function locked($this, i) {
    // Inline function 'kotlin.let' call
    var it = $this.lc_1.cc_1.o(i).em_1;
    return it >= 0 && !$this.ic_1.id_1[it];
  }
  function advance($this, dt) {
    var _iterator__ex2g4s = $this.nc_1.g();
    while (_iterator__ex2g4s.h()) {
      var row = _iterator__ex2g4s.i();
      var edge = 2.2;
      var inductionVariable = 0;
      var last = row.length;
      while (inductionVariable < last) {
        var i = row[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        var r = $this.uc_1[i];
        var c = $this.pc_1.o(i);
        var half = c.uz_1.h11_1 / 2;
        if (r.l16_1.equals(State_LOT_getInstance()) || r.l16_1.equals(State_WAIT_getInstance())) {
          var goal = edge + half;
          var z = $this.mc_1[i].xl_1;
          if (z - goal > 0.001) {
            var tmp = $this.mc_1[i];
            // Inline function 'kotlin.math.min' call
            var b = 1.5 + (z - goal) * 7.0;
            // Inline function 'kotlin.math.max' call
            var b_0 = z - Math.min(15.0, b) * dt;
            var tmp$ret$1 = Math.max(goal, b_0);
            $this.mc_1[i] = tmp.m17(tmp$ret$1);
          }
          edge = $this.mc_1[i].xl_1 + half + 0.34;
          var was = c.u10_1;
          c.u10_1 = $this.mc_1[i].xl_1 < $this.k13();
          if (c.u10_1 && !was) {
            c.wz_1 = $this.mc_1[i].wl_1;
            c.yz_1 = $this.mc_1[i].xl_1;
          }
        } else if (r.l16_1.equals(State_DRIVE_getInstance())) {
          // Inline function 'kotlin.math.sin' call
          var x = c.zz_1;
          // Inline function 'kotlin.math.abs' call
          var x_0 = Math.sin(x);
          var s = Math.abs(x_0);
          // Inline function 'kotlin.math.cos' call
          var x_1 = c.zz_1;
          // Inline function 'kotlin.math.abs' call
          var x_2 = Math.cos(x_1);
          var k = Math.abs(x_2);
          var end = c.yz_1 + k * half + s * 1.5 / 2 + 0.34;
          var tmp_0;
          // Inline function 'kotlin.math.abs' call
          var x_3 = c.wz_1 - $this.mc_1[i].wl_1;
          if (Math.abs(x_3) < s * half + k * 1.5 / 2 + 1.5 / 2 + 0.1) {
            tmp_0 = end > edge;
          } else {
            tmp_0 = false;
          }
          if (tmp_0)
            edge = end;
        }
      }
    }
  }
  function rolls($this, i) {
    var tmp0 = $this.nc_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (contains(element, i)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$0;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return 0.0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var row = tmp;
    var tmp_0;
    var tmp$ret$2;
    $l$block_0: {
      // Inline function 'kotlin.collections.first' call
      var inductionVariable = 0;
      var last = row.length;
      while (inductionVariable < last) {
        var element_0 = row[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.let' call
        var s = $this.uc_1[element_0].l16_1;
        if (s.equals(State_LOT_getInstance()) || s.equals(State_WAIT_getInstance())) {
          tmp$ret$2 = element_0;
          break $l$block_0;
        }
      }
      throw NoSuchElementException_init_$Create$_0('Array contains no element matching the predicate.');
    }
    if (tmp$ret$2 === i) {
      // Inline function 'kotlin.math.max' call
      var b = $this.mc_1[i].xl_1 - $this.pc_1.o(i).uz_1.h11_1 / 2 - 2.2;
      tmp_0 = Math.max(0.0, b);
    } else {
      tmp_0 = 0.0;
    }
    return tmp_0;
  }
  function moving($this, i) {
    return rolls($this, i) > 0.02;
  }
  function Tap(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function release($this, i) {
    var tmp = $this.uc_1[i];
    var _unary__edvuaz = $this.ad_1;
    $this.ad_1 = _unary__edvuaz + 1 | 0;
    tmp.v16_1 = _unary__edvuaz;
    $this.pc_1.o(i).a11_1 = false;
    $this.pc_1.o(i).b11_1 = false;
    // Inline function 'kotlin.let' call
    var it = $this.pc_1.o(i).c11_1;
    if (it >= 0)
      $this.pc_1.o(it).c11_1 = -1;
    $this.pc_1.o(i).c11_1 = -1;
    var inductionVariable = 0;
    var last = $this.pc_1.j() - 1 | 0;
    if (inductionVariable <= last)
      $l$loop: do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var c = $this.pc_1.o(j);
        if ($this.ic_1.id_1[j])
          continue $l$loop;
        if (c.a11_1 && $this.lc_1.cc_1.o(j).em_1 === i) {
          c.a11_1 = false;
          c.k15(2.4);
          c.j10_1 = 0.8;
          $this.oc_1.l15(Cue_UNLOCK_getInstance(), c.wz_1, 1.0, c.yz_1);
        }
        if ($this.lc_1.cc_1.o(j).bm_1 === i) {
          $this.uc_1[j].c17_1 = 0.0;
          $this.uc_1[j].d17_1 = true;
        }
        if (c.v10_1 && c.u10_1 && $this.ic_1.jd_1[j] === 0) {
          c.v10_1 = false;
          c.k15(2.2);
          $this.oc_1.l15(Cue_REVEAL_getInstance(), c.wz_1, 1.3, c.yz_1, c.vz_1);
        }
        if (c.w10_1 > 0) {
          if ($this.ic_1.cl(j)) {
            c.w10_1 = 0;
            c.k15(2.0);
            $this.oc_1.l15(Cue_THAW_getInstance(), c.wz_1, 0.8, c.yz_1);
          }
        }
      }
       while (inductionVariable <= last);
  }
  function bump($this, i) {
    var v = $this.mc_1[i];
    var best = 40.0;
    var hit = -1;
    var inductionVariable = 0;
    var last = $this.pc_1.j() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(j === i) && ($this.uc_1[j].l16_1.equals(State_LOT_getInstance()) || $this.uc_1[j].l16_1.equals(State_WAIT_getInstance())) && !$this.uc_1[j].d17_1 && $this.pc_1.o(j).u10_1 && blockedBy(v, $this.mc_1[j])) {
          var g = gapTo(v, $this.mc_1[j]);
          if (g < best) {
            best = g;
            hit = j;
          }
        }
      }
       while (inductionVariable <= last);
    if (hit < 0) {
      $this.pc_1.o(i).k15(1.2);
      return Unit_instance;
    }
    $this.uc_1[i].g17_1 = 0.0;
    // Inline function 'kotlin.math.max' call
    var b = best - 0.04;
    best = Math.max(0.0, b);
    var c = $this.pc_1.o(i);
    var h = hull($this, i);
    var way = new Body(v.wl_1 + v.gm_1 * best / 2, v.xl_1 + v.hm_1 * best / 2, v.gm_1, v.hm_1, h + best / 2);
    var tmp;
    var tmp_0;
    if (best < 0.06) {
      tmp_0 = true;
    } else {
      var tmp0 = still($this, i);
      var tmp$ret$1;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_1;
        if (isInterface(tmp0, Collection)) {
          tmp_1 = tmp0.p();
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp$ret$1 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.g();
        while (_iterator__ex2g4s.h()) {
          var element = _iterator__ex2g4s.i();
          if (covers(way.n17_1, way.o17_1, way.p17_1, way.q17_1, way.r17_1, way.s17_1, element.n17_1, element.o17_1, element.p17_1, element.q17_1, element.r17_1, element.s17_1)) {
            tmp$ret$1 = true;
            break $l$block_0;
          }
        }
        tmp$ret$1 = false;
      }
      tmp_0 = tmp$ret$1;
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = !$this.vc_1.u17(way, trips($this), $this.wc_1);
    }
    if (tmp) {
      c.v17(1.6);
      collide($this, i, hit, 0.0);
      return Unit_instance;
    }
    $this.uc_1[i].w16_1 = best;
    $this.uc_1[i].x16_1 = 0.0;
    $this.uc_1[i].y16_1 = hit;
    $this.oc_1.l15(Cue_START_getInstance(), $this.pc_1.o(i).wz_1, 0.3, $this.pc_1.o(i).yz_1, VOID, 0.5);
  }
  function collide($this, i, hit, way) {
    var v = $this.mc_1[i];
    var c = $this.pc_1.o(i);
    var h = $this.pc_1.o(hit);
    var half = c.uz_1.h11_1 / 2;
    // Inline function 'kotlin.math.min' call
    var b = way * 0.25;
    var power = 1.5 + Math.min(1.0, b);
    c.w17(-v.gm_1, -v.hm_1, power * 1.15);
    c.k15(0.9);
    h.w17(v.gm_1, v.hm_1, power);
    h.k15(0.8);
    h.j10_1 = 1.0;
    h.k10_1 = 0.75;
    $this.uc_1[i].g17_1 = 0.34 + (way > 0.0 ? 0.27 : 0.1);
    $this.oc_1.q15(Cue_BUMP_getInstance(), v.wl_1 + v.gm_1 * (way + half), 0.7, v.xl_1 + v.hm_1 * (way + half), c.vz_1, way > 0.0 ? 1.0 : 0.8);
  }
  function hull($this, i) {
    return $this.pc_1.o(i).uz_1.h11_1 / 2 * 0.93;
  }
  function trips($this, but) {
    but = but === VOID ? -1 : but;
    var o = ArrayList_init_$Create$();
    var inductionVariable = 0;
    var last = $this.uc_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(i === but)) {
          var tmp0_safe_receiver = $this.uc_1[i].n16_1;
          if (tmp0_safe_receiver == null)
            null;
          else {
            // Inline function 'kotlin.let' call
            o.f(tmp0_safe_receiver);
          }
        }
      }
       while (inductionVariable <= last);
    return o;
  }
  function still($this, but) {
    var o = ArrayList_init_$Create$_0($this.pc_1.j());
    var inductionVariable = 0;
    var last = $this.pc_1.j() - 1 | 0;
    if (inductionVariable <= last)
      $l$loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var r = $this.uc_1[i];
        if (i === but || !(r.n16_1 == null) || r.d17_1)
          continue $l$loop;
        var v = $this.mc_1[i];
        switch (r.l16_1.s1_1) {
          case 0:
          case 1:
            if ($this.pc_1.o(i).u10_1) {
              var b = r.x16_1 >= 0.0 ? r.w16_1 : rolls($this, i);
              o.f(new Body(v.wl_1 + v.gm_1 * b / 2, v.xl_1 + v.hm_1 * b / 2, v.gm_1, v.hm_1, hull($this, i) + b / 2));
            }

            break;
          case 3:
            o.f(new Body(Yard_instance.ku(r.m16_1), -5.25, 0.0, -1.0, hull($this, i)));
            break;
          case 6:
            o.f(new Body(Yard_instance.ku(r.m16_1), -5.25, 0.0, -1.0, hull($this, i)));
            if (r.r16_1 < 0.35) {
              o.f(new Body(r.z16_1, r.a17_1, v.gm_1, v.hm_1, hull($this, i)));
            }

            break;
          default:
            break;
        }
      }
       while (inductionVariable <= last);
    return o;
  }
  function launch($this) {
    if ($this.wc_1 < $this.xc_1)
      return Unit_instance;
    while (true) {
      var i = -1;
      var inductionVariable = 0;
      var last = $this.pc_1.j() - 1 | 0;
      if (inductionVariable <= last)
        do {
          var k = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if ($this.uc_1[k].l16_1.equals(State_WAIT_getInstance()) && (i < 0 || $this.uc_1[k].v16_1 < $this.uc_1[i].v16_1))
            i = k;
        }
         while (inductionVariable <= last);
      if (i < 0)
        return Unit_instance;
      var c = $this.pc_1.o(i);
      var r = $this.uc_1[i];
      if (r.d17_1 || r.c17_1 < 1.0 || moving($this, i))
        return Unit_instance;
      var open = 0;
      var inductionVariable_0 = 1;
      var last_0 = $this.zc_1;
      if (inductionVariable_0 <= last_0)
        do {
          var k_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if ($this.yc_1[k_0] < 0)
            open = open | 1 << k_0;
        }
         while (!(k_0 === last_0));
      if (open === 0)
        return Unit_instance;
      var v = $this.mc_1[i];
      if (r.o16_1 == null || !(r.p16_1 === open)) {
        r.p16_1 = open;
        var tmp = r;
        // Inline function 'kotlin.collections.filter' call
        var tmp0 = numberRangeToNumber(1, $this.zc_1);
        // Inline function 'kotlin.collections.filterTo' call
        var destination = ArrayList_init_$Create$();
        var inductionVariable_1 = tmp0.y8_1;
        var last_1 = tmp0.z8_1;
        if (inductionVariable_1 <= last_1)
          do {
            var element = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            if ((open >> element & 1) === 1) {
              destination.f(element);
            }
          }
           while (!(element === last_1));
        // Inline function 'kotlin.collections.sortedBy' call
        // Inline function 'kotlin.comparisons.compareBy' call
        var tmp_0 = LotPlay$launch$lambda(v, $this);
        var tmp$ret$4 = new sam$kotlin_Comparator$0_2(tmp_0);
        var tmp$ret$3 = sortedWith(destination, tmp$ret$4);
        // Inline function 'kotlin.collections.flatMap' call
        var tmp0_0 = take(tmp$ret$3, 3);
        // Inline function 'kotlin.collections.flatMapTo' call
        var destination_0 = ArrayList_init_$Create$();
        var _iterator__ex2g4s = tmp0_0.g();
        while (_iterator__ex2g4s.h()) {
          var element_0 = _iterator__ex2g4s.i();
          var list = ways($this, v, element_0);
          addAll(destination_0, list);
        }
        tmp.o16_1 = destination_0;
      }
      var t = $this.vc_1.x17(ensureNotNull(r.o16_1), still($this, i), trips($this), $this.wc_1 + 0.075);
      if (t == null) {
        $this.xc_1 = $this.wc_1 + 0.045;
        return Unit_instance;
      }
      $this.yc_1[t.a18_1] = i;
      r.m16_1 = t.a18_1;
      r.l16_1 = State_DRIVE_getInstance();
      r.n16_1 = t;
      r.o16_1 = null;
      r.q16_1 = 0.0;
      r.x16_1 = -1.0;
      r.r16_1 = -1.0;
    }
  }
  function ways($this, v, s) {
    var h = v.zl_1.h11_1 / 2 * 0.93;
    var o = ArrayList_init_$Create$_0(40);
    var inductionVariable = 0;
    if (inductionVariable <= 1)
      do {
        var dir = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var indexedObject = Companion_getInstance_18().q18_1;
        var inductionVariable_0 = 0;
        var last = indexedObject.length;
        $l$loop: while (inductionVariable_0 < last) {
          var out = indexedObject[inductionVariable_0];
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var tmp0_elvis_lhs = route($this, v.wl_1, v.xl_1, v.gm_1, v.hm_1, Yard_instance.ku(s), out, dir);
          var tmp;
          if (tmp0_elvis_lhs == null) {
            continue $l$loop;
          } else {
            tmp = tmp0_elvis_lhs;
          }
          var p = tmp;
          var indexedObject_0 = Companion_getInstance_18().r18_1;
          var inductionVariable_1 = 0;
          var last_0 = indexedObject_0.length;
          while (inductionVariable_1 < last_0) {
            var b = indexedObject_0[inductionVariable_1];
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            o.f(new Trip_0(listOf(new Leg(new Track(p, b[0], b[1]), 2.0, b[0] < 1.0 ? 26.0 : 34.0, 0.0)), h, s));
          }
        }
      }
       while (inductionVariable <= 1);
    return o;
  }
  function route($this, x, z, fx, fz, sx, out, dir) {
    var p = ArrayList_init_$Create$_0(20);
    route$to(p, x, z);
    var tx = fx > 1.0E-4 ? ($this.jc_1 - x) / fx : fx < -1.0E-4 ? (-$this.jc_1 - x) / fx : 999.0;
    var up = fz < -1.0E-4 ? (0.72 - z) / fz : 999.0;
    var down = fz > 1.0E-4 ? ($this.kc_1 - z) / fz : 999.0;
    // Inline function 'kotlin.math.min' call
    // Inline function 'kotlin.math.min' call
    var b = Math.min(up, down);
    var t = Math.min(tx, b);
    var tmp;
    if (t === tx) {
      // Inline function 'kotlin.math.abs' call
      tmp = Math.abs(fx);
    } else {
      // Inline function 'kotlin.math.abs' call
      tmp = Math.abs(fz);
    }
    // Inline function 'kotlin.math.max' call
    var b_0 = tmp;
    var e = out / Math.max(0.35, b_0);
    var hx = x + fx * (t + e);
    var hz = z + fz * (t + e);
    if (t === up) {
      if (dir === 1)
        return null;
      // Inline function 'kotlin.math.abs' call
      var x_0 = hx - sx;
      if (Math.abs(x_0) < 0.5) {
        route$to(p, (hx + sx) / 2, hz);
      } else {
        route$to(p, hx, hz);
        route$to(p, sx, hz);
      }
    } else {
      var side = fx >= 0.0 ? 1.0 : -1.0;
      if (t === down) {
        // Inline function 'kotlin.math.abs' call
        var x_1 = hx + sx;
        if (Math.abs(x_1) > 1.0)
          side = hx + sx * 0.3 > 0 ? 1.0 : -1.0;
        if (dir === 1)
          side = -side;
        route$to(p, hx, hz);
        route$to(p, side * $this.jc_1, hz);
      } else {
        route$to(p, hx, hz);
        if (dir === 0) {
          if (out > 0.0 && hz > 0.72 + 8.0) {
            route$to(p, side * $this.jc_1, hz - 5.0);
          } else if (out > 0.0) {
            route$to(p, hx, 0.72);
            route$to(p, sx, 0.72);
            route$to(p, sx, -5.25);
            return toFloatArray(p);
          }
        } else {
          if (out > 0.0 && hz < $this.kc_1 - 8.0) {
            route$to(p, side * $this.jc_1, hz + 5.0);
          }
          var q = out > 0.0 && hz >= $this.kc_1 - 8.0 ? hx : side * $this.jc_1;
          route$to(p, q, $this.kc_1);
          side = -side;
          route$to(p, side * $this.jc_1, $this.kc_1);
        }
      }
      route$to(p, side * $this.jc_1, 0.72);
      route$to(p, sx, 0.72);
    }
    route$to(p, sx, -5.25);
    return toFloatArray(p);
  }
  function leave_0($this, i) {
    var r = $this.uc_1[i];
    var x = Yard_instance.ku(r.m16_1);
    var h = hull($this, i);
    // Inline function 'kotlin.collections.map' call
    var this_0 = Companion_getInstance_18().s18_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(this_0.length);
    var inductionVariable = 0;
    var last = this_0.length;
    while (inductionVariable < last) {
      var item = this_0[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      // Inline function 'kotlin.floatArrayOf' call
      var tmp$ret$3 = new Float32Array([x, -5.25, x, item[0]]);
      var tmp = new Leg(new Track(tmp$ret$3, 1.0), 0.0, 20.0, 0.0, true);
      // Inline function 'kotlin.floatArrayOf' call
      var tmp$ret$4 = new Float32Array([x, item[0], x, -1.78, 44.0, -1.78]);
      var tmp$ret$2 = new Trip_0(listOf_0([tmp, new Leg(new Track(tmp$ret$4, item[1]), 0.0, 38.0, 38.0)]), h, r.m16_1, VOID, VOID, true);
      destination.f(tmp$ret$2);
    }
    var o = destination;
    var tmp0_elvis_lhs = $this.vc_1.x17(o, still($this, i), trips($this), $this.wc_1);
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    var t = tmp_0;
    r.n16_1 = t;
    $this.yc_1[r.m16_1] = -1;
    return true;
  }
  function flow($this, dt) {
    if ($this.cd_1.p()) {
      $this.dd_1 = 0.0;
      return Unit_instance;
    }
    $this.dd_1 = $this.dd_1 + dt * 30.0 * coerceAtMost_0(1.0 + 0.7 * ($this.cd_1.j() - 1 | 0), 4.0) * ($this.t18() ? 1.6 : 1.0);
    $l$loop: while (true) {
      var tmp;
      if ($this.dd_1 >= 1.0) {
        // Inline function 'kotlin.collections.isNotEmpty' call
        tmp = !$this.cd_1.p();
      } else {
        tmp = false;
      }
      if (!tmp) {
        break $l$loop;
      }
      var j = $this.cd_1.o(0);
      if (onTheWay($this, j.j17_1) || onTheWay($this, j.k17_1)) {
        $this.dd_1 = 0.0;
        return Unit_instance;
      }
      if (!$this.rc_1.u18()) {
        $this.dd_1 = 1.0;
        return Unit_instance;
      }
      var took = 0;
      var tint = 0;
      var log = j.i17_1;
      $l$loop_0: while (j.l17_1 < log.v14_1) {
        var _unary__edvuaz = j.l17_1;
        j.l17_1 = _unary__edvuaz + 1 | 0;
        var o = log.o(_unary__edvuaz);
        var k = Companion_instance_23.y18(o);
        if (k === 0)
          break $l$loop_0;
        if (k === 2) {
          $this.qc_1.e19(Companion_instance_23.d19(o), Companion_instance_23.z18(o));
        } else {
          var x = Companion_instance_23.z18(o);
          var y = Companion_instance_23.a19(o);
          var i = Companion_instance_23.b19(o);
          var r = $this.uc_1[i];
          var px = $this.qc_1.c12(x + 0.5);
          var h = y + 0.3;
          tint = $this.qc_1.t14(x, y);
          r.u16_1 = r.u16_1 + 1 | 0;
          var tmp_0 = tint;
          var tmp_1 = $this.qc_1.d12(h);
          var tmp_2 = $this.qc_1.e12(h);
          // Inline function 'kotlin.math.abs' call
          var x_0 = px - $this.pc_1.o(i).wz_1;
          var tmp$ret$1 = Math.abs(x_0);
          $this.rc_1.c19(i, tmp_0, px, tmp_1, tmp_2, tmp$ret$1);
          took = took + 1 | 0;
        }
      }
      if (j.l17_1 >= log.v14_1) {
        $this.cd_1.k3(0);
      }
      $this.dd_1 = $this.dd_1 - (took > 0 ? 1.0 : 0.4);
      if (took > 0 && $this.wc_1 > $this.ed_1) {
        $this.ed_1 = $this.wc_1 + 0.07;
        $this.oc_1.q15(Cue_POUR_getInstance(), 0.0, $this.qc_1.uy_1, $this.qc_1.vy_1, tint, took / 30.0);
      }
    }
  }
  function land($this, g) {
    var i = $this.rc_1.i12_1[g];
    var c = $this.pc_1.o(i);
    var r = $this.uc_1[i];
    r.s16_1 = r.s16_1 + 1 | 0;
    $this.fd_1 = $this.fd_1 + 1 | 0;
    c.e10_1 = r.s16_1 / r.t16_1;
    if ((r.s16_1 % 9 | 0) === 0) {
      c.k15(-0.32);
    }
  }
  function follow_0($this, r, c, dt) {
    var t = ensureNotNull(r.n16_1);
    t.f19($this.wc_1);
    r.q16_1 = t.k18_1;
    c.wz_1 = t.h18_1;
    c.yz_1 = t.i18_1;
    c.zz_1 = t.j18_1;
    r.e17_1 = r.e17_1 + t.k18_1 * dt;
    return t.b18_1 + t.e18_1 - $this.wc_1;
  }
  function drive_0($this, i, dt) {
    var r = $this.uc_1[i];
    var c = $this.pc_1.o(i);
    var v = $this.mc_1[i];
    switch (r.l16_1.s1_1) {
      case 0:
      case 1:
        if (r.d17_1) {
          c.u10_1 = false;
          var b = new Body(v.wl_1, v.xl_1, v.gm_1, v.hm_1, hull($this, i));
          var tmp;
          var tmp_0;
          var tmp0 = still($this, i);
          var tmp$ret$0;
          $l$block_0: {
            // Inline function 'kotlin.collections.any' call
            var tmp_1;
            if (isInterface(tmp0, Collection)) {
              tmp_1 = tmp0.p();
            } else {
              tmp_1 = false;
            }
            if (tmp_1) {
              tmp$ret$0 = false;
              break $l$block_0;
            }
            var _iterator__ex2g4s = tmp0.g();
            while (_iterator__ex2g4s.h()) {
              var element = _iterator__ex2g4s.i();
              if (covers(b.n17_1, b.o17_1, b.p17_1, b.q17_1, b.r17_1, 0.7095, element.n17_1, element.o17_1, element.p17_1, element.q17_1, element.r17_1, 0.7095)) {
                tmp$ret$0 = true;
                break $l$block_0;
              }
            }
            tmp$ret$0 = false;
          }
          if (tmp$ret$0) {
            tmp_0 = true;
          } else {
            tmp_0 = (v.bm_1 >= 0 && $this.uc_1[v.bm_1].d17_1);
          }
          if (tmp_0) {
            tmp = true;
          } else {
            tmp = !$this.vc_1.u17(b, trips($this), $this.wc_1);
          }
          if (tmp)
            return Unit_instance;
          r.d17_1 = false;
          c.u10_1 = true;
          $this.oc_1.l15(Cue_ROLL_OUT_getInstance(), c.wz_1, 0.4, c.yz_1, c.vz_1);
          if (c.v10_1 && $this.ic_1.jd_1[i] === 0) {
            c.v10_1 = false;
            $this.oc_1.l15(Cue_REVEAL_getInstance(), c.wz_1, 1.3, c.yz_1, c.vz_1);
          }
        }

        if (r.c17_1 < 1.0) {
          var tmp_2 = r;
          // Inline function 'kotlin.math.min' call
          var b_0 = r.c17_1 + dt * 3.0;
          tmp_2.c17_1 = Math.min(1.0, b_0);
        }

        var back = (1 - smooth(r.c17_1)) * 2.1;
        var push = -back;
        if (r.x16_1 >= 0) {
          var go = coerceIn_0(r.w16_1 / 18.0, 0.07, 0.32);
          var was = r.x16_1;
          r.x16_1 = r.x16_1 + dt;
          var u = coerceIn_0((r.x16_1 - go) / 0.27, 0.0, 1.0);
          push = push + (r.x16_1 < go ? r.w16_1 * (r.x16_1 / go) * (r.x16_1 / go) : r.w16_1 * (1 - u) * (1 - u) * (1 + 0.6 * u));
          if (was < go && r.x16_1 >= go) {
            collide($this, i, r.y16_1, r.w16_1);
          }
          if (r.x16_1 > go + 0.27)
            r.x16_1 = -1.0;
        }

        if (r.g17_1 > 0.0) {
          var tmp_3 = r;
          // Inline function 'kotlin.math.max' call
          var b_1 = r.g17_1 - dt;
          tmp_3.g17_1 = Math.max(0.0, b_1);
          // Inline function 'kotlin.math.min' call
          var b_2 = r.g17_1 / 0.34;
          var u_0 = Math.min(1.0, b_2);
          var tmp_4 = c;
          var tmp_5;
          if (r.g17_1 < 0.34) {
            // Inline function 'kotlin.math.sin' call
            var x = u_0 * 15.7;
            tmp_5 = Math.sin(x) * 0.036 * u_0 * 2.5 / c.uz_1.h11_1;
          } else {
            tmp_5 = 0.0;
          }
          tmp_4.zz_1 = v.yl_1 + tmp_5;
        } else if (r.c17_1 >= 1.0)
          c.zz_1 = v.yl_1;
        if (r.l16_1.equals(State_WAIT_getInstance()) && !r.d17_1) {
          r.h17_1 = r.h17_1 + dt;
          if (r.h17_1 > 0.15) {
            r.h17_1 = 0.0;
            c.k15(0.75);
            c.v17(-0.7);
            $this.oc_1.q15(Cue_PUFF_getInstance(), c.wz_1 - v.gm_1 * c.uz_1.h11_1 * 0.52, 0.22, c.yz_1 - v.hm_1 * c.uz_1.h11_1 * 0.52, -1, 0.3);
          }
        }

        c.wz_1 = v.wl_1 + v.gm_1 * push;
        c.yz_1 = v.xl_1 + v.hm_1 * push;
        c.c10_1 = 0.35 + 0.65 * smooth($this.lc_1.g19() ? ($this.k13() - v.xl_1) / 1.7 : r.c17_1 * 1.6);
        break;
      case 2:
        var t = ensureNotNull(r.n16_1);
        var left = follow_0($this, r, c, dt);
        if (r.r16_1 < 0.0 && $this.wc_1 >= t.b18_1) {
          r.r16_1 = 0.0;
          var tmp_6 = Cue_START_getInstance();
          var tmp_7 = c.wz_1;
          // Inline function 'kotlin.math.sin' call
          var x_0 = c.zz_1;
          var tmp_8 = tmp_7 - Math.sin(x_0) * c.uz_1.h11_1 / 2;
          var tmp_9 = c.yz_1;
          // Inline function 'kotlin.math.cos' call
          var x_1 = c.zz_1;
          var tmp$ret$7 = Math.cos(x_1);
          $this.oc_1.q15(tmp_6, tmp_8, 0.3, tmp_9 + tmp$ret$7 * c.uz_1.h11_1 / 2, c.vz_1, 1.0);
        }

        if (r.e17_1 > 0.62) {
          r.e17_1 = 0.0;
          var tmp_10 = Cue_PUFF_getInstance();
          var tmp_11 = c.wz_1;
          // Inline function 'kotlin.math.sin' call
          var x_2 = c.zz_1;
          var tmp_12 = tmp_11 - Math.sin(x_2) * c.uz_1.h11_1 * 0.5;
          var tmp_13 = c.yz_1;
          // Inline function 'kotlin.math.cos' call
          var x_3 = c.zz_1;
          var tmp_14 = tmp_13 + Math.cos(x_3) * c.uz_1.h11_1 * 0.5;
          // Inline function 'kotlin.math.min' call
          var b_3 = r.q16_1 / 20.0;
          var tmp$ret$10 = Math.min(1.0, b_3);
          $this.oc_1.q15(tmp_10, tmp_12, 0.22, tmp_14, -1, tmp$ret$10);
        }

        if (left < 0.3)
          c.z10_1 = false;
        if (left <= 0.0) {
          r.l16_1 = State_DOCKED_getInstance();
          r.n16_1 = null;
          r.r16_1 = 0.0;
          c.wz_1 = Yard_instance.ku(r.m16_1);
          c.yz_1 = -5.25;
          c.zz_1 = 0.0;
          c.k15(-1.9);
          c.v17(-1.3);
          $this.oc_1.l15(Cue_DOCK_getInstance(), c.wz_1, 0.3, c.yz_1, c.vz_1);
        }

        break;
      case 6:
        r.r16_1 = r.r16_1 + dt / 1.55;
        var u_1 = smooth((r.r16_1 - 0.2) / 0.62);
        var h = smooth(r.r16_1 / 0.28) * (1 - smooth((r.r16_1 - 0.8) / 0.2));
        var tx = Yard_instance.ku(0);
        c.wz_1 = r.z16_1 + (tx - r.z16_1) * u_1;
        c.yz_1 = r.a17_1 + (-5.25 - r.a17_1) * u_1;
        c.xz_1 = h * 5.2;
        c.zz_1 = r.b17_1 + wrap(-r.b17_1) * u_1;
        var tmp_15 = c;
        // Inline function 'kotlin.math.sin' call

        var x_4 = r.r16_1 * 9.0;
        tmp_15.b10_1 = Math.sin(x_4) * 0.05 * h;
        if (r.r16_1 > 0.74)
          c.z10_1 = false;
        if (r.r16_1 >= 1.0) {
          r.l16_1 = State_DOCKED_getInstance();
          c.xz_1 = 0.0;
          c.b10_1 = 0.0;
          c.k15(-4.0);
          $this.oc_1.l15(Cue_DROP_getInstance(), c.wz_1, 0.3, c.yz_1, c.vz_1);
        }

        break;
      case 3:
        if (r.s16_1 >= r.t16_1) {
          r.r16_1 = r.r16_1 + dt;
          if (r.r16_1 === dt) {
            c.k15(3.4);
            c.v17(-1.2);
            $this.oc_1.q15(Cue_FULL_getInstance(), c.wz_1, 1.2, c.yz_1, c.vz_1, c.uz_1.g11_1);
          }
          if (r.r16_1 > 0.17 && leave_0($this, i)) {
            r.l16_1 = State_OUT_getInstance();
            r.q16_1 = 0.0;
          }
        } else
          r.r16_1 = 0.0;
        break;
      case 4:
      case 5:
        if (!(r.n16_1 == null)) {
          var left_0 = follow_0($this, r, c, dt);
          if (r.e17_1 > 0.7 && !ensureNotNull(r.n16_1).l18_1) {
            r.e17_1 = 0.0;
            if (c.wz_1 < 18.0) {
              var tmp_16 = Cue_LEAVE_getInstance();
              var tmp_17 = c.wz_1;
              // Inline function 'kotlin.math.sin' call
              var x_5 = c.zz_1;
              var tmp_18 = tmp_17 - Math.sin(x_5) * c.uz_1.h11_1 / 2;
              var tmp_19 = c.yz_1;
              // Inline function 'kotlin.math.cos' call
              var x_6 = c.zz_1;
              var tmp$ret$13 = Math.cos(x_6);
              $this.oc_1.q15(tmp_16, tmp_18, 0.5, tmp_19 + tmp$ret$13 * c.uz_1.h11_1 / 2, c.vz_1, 0.5);
            }
          }
          if (c.wz_1 > 14.0)
            r.l16_1 = State_GONE_getInstance();
          if (left_0 <= 0.0) {
            r.n16_1 = null;
            c.u10_1 = false;
          }
        }

        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
  }
  function Companion_18() {
    Companion_instance_18 = this;
    this.m18_1 = 30.0;
    this.n18_1 = 0.075;
    this.o18_1 = 0.27;
    this.p18_1 = 0.34;
    var tmp = this;
    // Inline function 'kotlin.floatArrayOf' call
    tmp.q18_1 = new Float32Array([0.0, 0.5, 1.0, 1.6]);
    var tmp_0 = this;
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_1 = new Float32Array([2.3, 1.35]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_2 = new Float32Array([1.4, 1.35]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_3 = new Float32Array([0.8, 1.0]);
    // Inline function 'kotlin.floatArrayOf' call
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp_0.r18_1 = [tmp_1, tmp_2, tmp_3, new Float32Array([0.4, 0.7])];
    var tmp_4 = this;
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_5 = new Float32Array([-0.78, 1.0]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_6 = new Float32Array([-0.78 + 0.2, 0.7]);
    // Inline function 'kotlin.floatArrayOf' call
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp_4.s18_1 = [tmp_5, tmp_6, new Float32Array([-0.78 - 0.4, 0.6])];
  }
  var Companion_instance_18;
  function Companion_getInstance_18() {
    if (Companion_instance_18 == null)
      new Companion_18();
    return Companion_instance_18;
  }
  function sam$kotlin_Comparator$0_1(function_0) {
    this.h19_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_1).b7 = function (a, b) {
    return this.h19_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_1).compare = function (a, b) {
    return this.b7(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_1).b2 = function () {
    return this.h19_1;
  };
  protoOf(sam$kotlin_Comparator$0_1).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.b2(), other.b2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_1).hashCode = function () {
    return hashCode_0(this.b2());
  };
  function sam$kotlin_Comparator$0_2(function_0) {
    this.i19_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_2).b7 = function (a, b) {
    return this.i19_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_2).compare = function (a, b) {
    return this.b7(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_2).b2 = function () {
    return this.i19_1;
  };
  protoOf(sam$kotlin_Comparator$0_2).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.b2(), other.b2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_2).hashCode = function () {
    return hashCode_0(this.b2());
  };
  function LotPlay$rows$lambda(this$0) {
    return function (a, b) {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      var tmp = this$0.lc_1.cc_1.o(a).xl_1;
      var tmp$ret$2 = this$0.lc_1.cc_1.o(b).xl_1;
      return compareValues(tmp, tmp$ret$2);
    };
  }
  function tap$no(both, this$0, strength) {
    var inductionVariable = 0;
    var last = both.length;
    while (inductionVariable < last) {
      var k = both[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      this$0.pc_1.o(k).k15(strength);
      this$0.uc_1[k].g17_1 = 0.34;
    }
  }
  function LotPlay$launch$lambda($v, this$0) {
    return function (a, b) {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      // Inline function 'kotlin.math.abs' call
      var x = Yard_instance.ku(a) - coerceIn_0($v.wl_1 + $v.gm_1 * 6.0, -this$0.jc_1, this$0.jc_1);
      var tmp = Math.abs(x);
      // Inline function 'kotlin.math.abs' call
      var x_0 = Yard_instance.ku(b) - coerceIn_0($v.wl_1 + $v.gm_1 * 6.0, -this$0.jc_1, this$0.jc_1);
      var tmp$ret$3 = Math.abs(x_0);
      return compareValues(tmp, tmp$ret$3);
    };
  }
  function route$to(p, a, b) {
    p.f(a);
    p.f(b);
  }
  function State_LOT_getInstance() {
    static_init_7();
    return State_LOT_instance;
  }
  function State_WAIT_getInstance() {
    static_init_7();
    return State_WAIT_instance;
  }
  function State_DRIVE_getInstance() {
    static_init_7();
    return State_DRIVE_instance;
  }
  function State_DOCKED_getInstance() {
    static_init_7();
    return State_DOCKED_instance;
  }
  function State_OUT_getInstance() {
    static_init_7();
    return State_OUT_instance;
  }
  function State_GONE_getInstance() {
    static_init_7();
    return State_GONE_instance;
  }
  function State_FLY_getInstance() {
    static_init_7();
    return State_FLY_instance;
  }
  function Tap_GO_getInstance() {
    static_init_8();
    return Tap_GO_instance;
  }
  function Tap_BLOCKED_getInstance() {
    static_init_8();
    return Tap_BLOCKED_instance;
  }
  function Tap_FULL_getInstance() {
    static_init_8();
    return Tap_FULL_instance;
  }
  function Tap_FROZEN_getInstance() {
    static_init_8();
    return Tap_FROZEN_instance;
  }
  function Tap_LOCKED_getInstance() {
    static_init_8();
    return Tap_LOCKED_instance;
  }
  function Tap_PAIR_getInstance() {
    static_init_8();
    return Tap_PAIR_instance;
  }
  function Tap_NOTHING_getInstance() {
    static_init_8();
    return Tap_NOTHING_instance;
  }
  function LotPlay(full, board, past) {
    Companion_getInstance_18();
    past = past === VOID ? null : past;
    this.ic_1 = board;
    var half = 0.0;
    var z0 = 99.0;
    var z1 = 0.0;
    var _iterator__ex2g4s = full.cc_1.g();
    while (_iterator__ex2g4s.h()) {
      var v = _iterator__ex2g4s.i();
      var h = v.zl_1.h11_1 / 2;
      var w = 1.5 / 2;
      var tmp0 = half;
      // Inline function 'kotlin.math.abs' call
      var x = v.wl_1;
      var tmp = Math.abs(x);
      // Inline function 'kotlin.math.abs' call
      var x_0 = v.gm_1;
      var tmp_0 = tmp + Math.abs(x_0) * h;
      // Inline function 'kotlin.math.abs' call
      var x_1 = v.hm_1;
      // Inline function 'kotlin.math.max' call
      var b = tmp_0 + Math.abs(x_1) * w;
      half = Math.max(tmp0, b);
      // Inline function 'kotlin.math.abs' call
      var x_2 = v.hm_1;
      var tmp_1 = Math.abs(x_2) * h;
      // Inline function 'kotlin.math.abs' call
      var x_3 = v.gm_1;
      var e = tmp_1 + Math.abs(x_3) * w;
      var tmp0_0 = z0;
      // Inline function 'kotlin.math.min' call
      var b_0 = v.xl_1 - e;
      z0 = Math.min(tmp0_0, b_0);
      var tmp0_1 = z1;
      // Inline function 'kotlin.math.max' call
      var b_1 = v.xl_1 + e;
      z1 = Math.max(tmp0_1, b_1);
    }
    var _iterator__ex2g4s_0 = full.dc_1.g();
    while (_iterator__ex2g4s_0.h()) {
      var d = _iterator__ex2g4s_0.i();
      var tmp0_2 = half;
      // Inline function 'kotlin.math.abs' call
      var x_4 = d.d13_1;
      // Inline function 'kotlin.math.max' call
      var b_2 = Math.abs(x_4) + 1.2;
      half = Math.max(tmp0_2, b_2);
      var tmp0_3 = z0;
      // Inline function 'kotlin.math.min' call
      var b_3 = d.e13_1 - 1.2;
      z0 = Math.min(tmp0_3, b_3);
      var tmp0_4 = z1;
      // Inline function 'kotlin.math.max' call
      var b_4 = d.e13_1 + 1.2;
      z1 = Math.max(tmp0_4, b_4);
    }
    if (full.g19()) {
      this.jc_1 = 8.7;
      this.kc_1 = 21.2;
      // Inline function 'kotlin.collections.map' call
      var this_0 = full.cc_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s_1 = this_0.g();
      while (_iterator__ex2g4s_1.h()) {
        var item = _iterator__ex2g4s_1.i();
        var tmp$ret$14 = item.wl_1;
        destination.f(tmp$ret$14);
      }
      var at = sorted(distinct(destination));
      var pitch;
      switch (at.j()) {
        case 3:
          pitch = 4.4;
          break;
        case 4:
          pitch = 3.7;
          break;
        default:
          pitch = 3.05;
          break;
      }
      var tmp_2 = this;
      // Inline function 'kotlin.collections.map' call
      var this_1 = full.cc_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
      var _iterator__ex2g4s_2 = this_1.g();
      while (_iterator__ex2g4s_2.h()) {
        var item_0 = _iterator__ex2g4s_2.i();
        var tmp$ret$17 = item_0.j19(item_0.xl_1, (at.j1(item_0.wl_1) - (at.j() - 1 | 0) / 2.0) * pitch);
        destination_0.f(tmp$ret$17);
      }
      tmp_2.lc_1 = new Level(full.bc_1, destination_0, full.dc_1, full.ec_1, full.fc_1, full.gc_1);
    } else if (z1 - z0 < 19.0) {
      var up = z0 - 3.1;
      this.jc_1 = coerceIn_0(half + 1.6, 8.7, 10.6);
      var tmp_3 = this;
      // Inline function 'kotlin.math.min' call
      var b_5 = z1 - up + 2.9;
      tmp_3.kc_1 = Math.min(26.6, b_5);
      var tmp_4 = this;
      // Inline function 'kotlin.collections.map' call
      var this_2 = full.cc_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
      var _iterator__ex2g4s_3 = this_2.g();
      while (_iterator__ex2g4s_3.h()) {
        var item_1 = _iterator__ex2g4s_3.i();
        var tmp$ret$21 = item_1.m17(item_1.xl_1 - up);
        destination_1.f(tmp$ret$21);
      }
      var tmp_5 = destination_1;
      // Inline function 'kotlin.collections.map' call
      var this_3 = full.dc_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
      var _iterator__ex2g4s_4 = this_3.g();
      while (_iterator__ex2g4s_4.h()) {
        var item_2 = _iterator__ex2g4s_4.i();
        var tmp$ret$24 = new Depot(item_2.d13_1, item_2.e13_1 - up, item_2.f13_1, item_2.g13_1, item_2.h13_1);
        destination_2.f(tmp$ret$24);
      }
      tmp_4.lc_1 = new Level(full.bc_1, tmp_5, destination_2, full.ec_1, full.fc_1, full.gc_1);
    } else {
      this.jc_1 = 10.6;
      this.kc_1 = 26.6;
      this.lc_1 = full;
    }
    var tmp_6 = this;
    var tmp_7 = 0;
    var tmp_8 = this.lc_1.cc_1.j();
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_9 = Array(tmp_8);
    while (tmp_7 < tmp_8) {
      var tmp_10 = tmp_7;
      tmp_9[tmp_10] = this.lc_1.cc_1.o(tmp_10);
      tmp_7 = tmp_7 + 1 | 0;
    }
    tmp_6.mc_1 = tmp_9;
    var tmp_11 = this;
    var tmp_12;
    if (this.lc_1.g19()) {
      // Inline function 'kotlin.collections.groupBy' call
      var tmp0_5 = get_indices_0(this.lc_1.cc_1);
      // Inline function 'kotlin.collections.groupByTo' call
      var destination_3 = LinkedHashMap_init_$Create$();
      var inductionVariable = tmp0_5.y8_1;
      var last = tmp0_5.z8_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = element;
          var key = this.lc_1.cc_1.o(it).wl_1;
          // Inline function 'kotlin.collections.getOrPut' call
          var value = destination_3.o1(key);
          var tmp_13;
          if (value == null) {
            var answer = ArrayList_init_$Create$();
            destination_3.d3(key, answer);
            tmp_13 = answer;
          } else {
            tmp_13 = value;
          }
          var list = tmp_13;
          list.f(element);
        }
         while (!(element === last));
      // Inline function 'kotlin.collections.map' call
      var this_4 = destination_3.p1();
      // Inline function 'kotlin.collections.mapTo' call
      var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_4, 10));
      var _iterator__ex2g4s_5 = this_4.g();
      while (_iterator__ex2g4s_5.h()) {
        var item_3 = _iterator__ex2g4s_5.i();
        // Inline function 'kotlin.collections.sortedBy' call
        // Inline function 'kotlin.comparisons.compareBy' call
        var tmp_14 = LotPlay$rows$lambda(this);
        var tmp$ret$36 = new sam$kotlin_Comparator$0_1(tmp_14);
        var tmp$ret$35 = sortedWith(item_3, tmp$ret$36);
        var tmp$ret$34 = toIntArray(tmp$ret$35);
        destination_4.f(tmp$ret$34);
      }
      tmp_12 = destination_4;
    } else {
      tmp_12 = emptyList();
    }
    tmp_11.nc_1 = tmp_12;
    this.oc_1 = new Cues();
    var tmp_15 = this;
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var size = this.lc_1.cc_1.j();
    var list_0 = ArrayList_init_$Create$_0(size);
    // Inline function 'kotlin.repeat' call
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < size)
      do {
        var index = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var v_0 = this.lc_1.cc_1.o(index);
        // Inline function 'kotlin.apply' call
        var this_5 = new Car(index, v_0.zl_1, this.ic_1.hd_1[index]);
        this_5.wz_1 = v_0.wl_1;
        this_5.yz_1 = v_0.xl_1;
        this_5.zz_1 = v_0.yl_1;
        this_5.w10_1 = v_0.cm_1;
        this_5.v10_1 = v_0.dm_1;
        this_5.a11_1 = locked(this, index);
        var tmp_16 = this_5;
        var tmp_17;
        if (!this.ic_1.id_1[index]) {
          var tmp0_6 = this.lc_1.cc_1;
          var tmp$ret$44;
          $l$block_0: {
            // Inline function 'kotlin.collections.any' call
            var tmp_18;
            if (isInterface(tmp0_6, Collection)) {
              tmp_18 = tmp0_6.p();
            } else {
              tmp_18 = false;
            }
            if (tmp_18) {
              tmp$ret$44 = false;
              break $l$block_0;
            }
            var _iterator__ex2g4s_6 = tmp0_6.g();
            while (_iterator__ex2g4s_6.h()) {
              var element_0 = _iterator__ex2g4s_6.i();
              if (element_0.em_1 === index) {
                tmp$ret$44 = true;
                break $l$block_0;
              }
            }
            tmp$ret$44 = false;
          }
          tmp_17 = tmp$ret$44;
        } else {
          tmp_17 = false;
        }
        tmp_16.b11_1 = tmp_17;
        var tmp_19 = this_5;
        // Inline function 'kotlin.collections.filter' call
        var tmp0_7 = get_indices_0(this.lc_1.cc_1);
        // Inline function 'kotlin.collections.filterTo' call
        var destination_5 = ArrayList_init_$Create$();
        var inductionVariable_1 = tmp0_7.y8_1;
        var last_0 = tmp0_7.z8_1;
        if (inductionVariable_1 <= last_0)
          do {
            var element_1 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var it_0 = element_1;
            if (this.lc_1.cc_1.o(it_0).em_1 >= 0) {
              destination_5.f(element_1);
            }
          }
           while (!(element_1 === last_0));
        var tmp$ret$49;
        $l$block_1: {
          // Inline function 'kotlin.collections.indexOfFirst' call
          var index_0 = 0;
          var _iterator__ex2g4s_7 = destination_5.g();
          while (_iterator__ex2g4s_7.h()) {
            var item_4 = _iterator__ex2g4s_7.i();
            if (item_4 === index || this.lc_1.cc_1.o(item_4).em_1 === index) {
              tmp$ret$49 = index_0;
              break $l$block_1;
            }
            index_0 = index_0 + 1 | 0;
          }
          tmp$ret$49 = -1;
        }
        tmp_19.d11_1 = coerceAtLeast(tmp$ret$49, 0);
        var tmp_20 = this_5;
        // Inline function 'kotlin.let' call
        var m = v_0.fm_1;
        tmp_20.c11_1 = m >= 0 && !this.ic_1.id_1[m] && !this.ic_1.id_1[index] ? m : -1;
        list_0.f(this_5);
      }
       while (inductionVariable_0 < size);
    tmp_15.pc_1 = list_0;
    var tmp_21 = this;
    // Inline function 'kotlin.also' call
    var this_6 = new Pane(full.ec_1, (this.jc_1 + 0.6) * 0.0318);
    if (!(past == null)) {
      this_6.k19(past);
    }
    tmp_21.qc_1 = this_6;
    this.rc_1 = new Grains();
    var tmp_22 = this;
    // Inline function 'kotlin.floatArrayOf' call
    tmp_22.sc_1 = new Float32Array([-this.jc_1 - 0.6, this.qc_1.e12(45 + 1.5) - (this.qc_1.d12(45 + 1.5) - 0.9) * 0.554, this.jc_1 + 0.6, this.kc_1 + 0.4]);
    var tmp_23 = this;
    // Inline function 'kotlin.floatArrayOf' call
    tmp_23.tc_1 = new Float32Array([this.qc_1.d12(45 + 1.5), this.qc_1.e12(45 + 1.5)]);
    var tmp_24 = this;
    var tmp_25 = 0;
    var tmp_26 = this.pc_1.j();
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_27 = Array(tmp_26);
    while (tmp_25 < tmp_26) {
      tmp_27[tmp_25] = new Run();
      tmp_25 = tmp_25 + 1 | 0;
    }
    tmp_24.uc_1 = tmp_27;
    this.vc_1 = new Traffic();
    this.wc_1 = 0.0;
    this.xc_1 = 0.0;
    var tmp_28 = this;
    var tmp_29 = 0;
    var tmp_30 = new Int32Array(8);
    while (tmp_29 < 8) {
      tmp_30[tmp_29] = -1;
      tmp_29 = tmp_29 + 1 | 0;
    }
    tmp_28.yc_1 = tmp_30;
    this.zc_1 = this.ic_1.pd_1;
    this.ad_1 = 0;
    this.bd_1 = -1.0;
    this.cd_1 = ArrayList_init_$Create$();
    this.dd_1 = 0.0;
    this.ed_1 = 0.0;
    this.fd_1 = 0;
    var inductionVariable_2 = 0;
    var last_1 = this.pc_1.j() - 1 | 0;
    if (inductionVariable_2 <= last_1)
      do {
        var i = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        var c = this.pc_1.o(i);
        var v_1 = this.lc_1.cc_1.o(i);
        this.uc_1[i].t16_1 = this.ic_1.od_1[i];
        if (this.ic_1.id_1[i]) {
          this.uc_1[i].l16_1 = State_GONE_getInstance();
          c.u10_1 = false;
        } else if (v_1.bm_1 >= 0 && !this.ic_1.id_1[v_1.bm_1])
          c.u10_1 = false;
        if (this.ic_1.rd_1 >= v_1.cm_1)
          c.w10_1 = 0;
        if (this.ic_1.jd_1[i] === 0)
          c.v10_1 = false;
      }
       while (inductionVariable_2 <= last_1);
    var inductionVariable_3 = 0;
    var last_2 = this.ic_1.qd_1;
    if (inductionVariable_3 < last_2)
      do {
        var p = inductionVariable_3;
        inductionVariable_3 = inductionVariable_3 + 1 | 0;
        var i_0 = this.ic_1.ld_1[p];
        var r = this.uc_1[i_0];
        var c_0 = this.pc_1.o(i_0);
        var tmp_31;
        if (this.ic_1.nd_1[p]) {
          tmp_31 = 0;
        } else {
          var tmp0_8 = numberRangeToNumber(1, 7);
          var tmp$ret$60;
          $l$block_2: {
            // Inline function 'kotlin.collections.first' call
            var inductionVariable_4 = tmp0_8.y8_1;
            var last_3 = tmp0_8.z8_1;
            if (inductionVariable_4 <= last_3)
              do {
                var element_2 = inductionVariable_4;
                inductionVariable_4 = inductionVariable_4 + 1 | 0;
                var it_1 = element_2;
                if (this.yc_1[it_1] < 0) {
                  tmp$ret$60 = element_2;
                  break $l$block_2;
                }
              }
               while (!(element_2 === last_3));
            throw NoSuchElementException_init_$Create$_0('Collection contains no element matching the predicate.');
          }
          tmp_31 = tmp$ret$60;
        }
        var s = tmp_31;
        this.yc_1[s] = i_0;
        r.m16_1 = s;
        r.l16_1 = State_DOCKED_getInstance();
        r.s16_1 = r.t16_1 - this.ic_1.md_1[p] | 0;
        r.u16_1 = r.s16_1;
        var tmp_32 = r;
        var _unary__edvuaz = this.ad_1;
        this.ad_1 = _unary__edvuaz + 1 | 0;
        tmp_32.v16_1 = _unary__edvuaz;
        r.f17_1 = s === 0;
        c_0.u10_1 = true;
        c_0.v10_1 = false;
        c_0.wz_1 = Yard_instance.ku(s);
        c_0.yz_1 = -5.25;
        c_0.zz_1 = 0.0;
        c_0.z10_1 = false;
        c_0.d10_1 = r.s16_1 / r.t16_1;
        c_0.e10_1 = c_0.d10_1;
      }
       while (inductionVariable_3 < last_2);
    this.fd_1 = 2880 - this.ic_1.kd_1.h14_1 | 0;
    advance(this, 9.0);
  }
  protoOf(LotPlay).yk = function () {
    return this.oc_1;
  };
  protoOf(LotPlay).zk = function () {
    return this.pc_1;
  };
  protoOf(LotPlay).sz = function () {
    return this.qc_1;
  };
  protoOf(LotPlay).h12 = function () {
    return this.rc_1;
  };
  protoOf(LotPlay).qz = function () {
    return this.sc_1;
  };
  protoOf(LotPlay).rz = function () {
    return this.tc_1;
  };
  protoOf(LotPlay).al = function (i) {
    return this.uc_1[i].l16_1;
  };
  protoOf(LotPlay).k13 = function () {
    return this.kc_1 - 2.1;
  };
  protoOf(LotPlay).c13 = function (show) {
    var _iterator__ex2g4s = this.nc_1.g();
    while (_iterator__ex2g4s.h()) {
      var row = _iterator__ex2g4s.i();
      var tmp = this.lc_1.cc_1.o(row[0]).wl_1;
      // Inline function 'kotlin.collections.count' call
      var count = 0;
      var inductionVariable = 0;
      var last = row.length;
      while (inductionVariable < last) {
        var element = row[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (this.uc_1[element].l16_1.equals(State_LOT_getInstance()) && !this.pc_1.o(element).u10_1) {
          count = count + 1 | 0;
        }
      }
      show(tmp, count);
    }
  };
  protoOf(LotPlay).td = function () {
    var tmp;
    if (this.ic_1.td()) {
      var tmp0 = this.uc_1;
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlin.collections.all' call
        var inductionVariable = 0;
        var last = tmp0.length;
        while (inductionVariable < last) {
          var element = tmp0[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          if (!element.l16_1.equals(State_GONE_getInstance())) {
            tmp$ret$0 = false;
            break $l$block;
          }
        }
        tmp$ret$0 = true;
      }
      tmp = tmp$ret$0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(LotPlay).ud = function () {
    return this.ic_1.ud() && this.ph();
  };
  protoOf(LotPlay).ph = function () {
    var tmp;
    if (this.cd_1.p() && this.rc_1.s12_1 === 0) {
      var tmp0 = this.uc_1;
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlin.collections.all' call
        var inductionVariable = 0;
        var last = tmp0.length;
        while (inductionVariable < last) {
          var element = tmp0[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          if (!((element.l16_1.equals(State_LOT_getInstance()) || (element.l16_1.equals(State_DOCKED_getInstance()) && element.s16_1 < element.t16_1) || element.l16_1.equals(State_GONE_getInstance())) && element.x16_1 < 0)) {
            tmp$ret$0 = false;
            break $l$block;
          }
        }
        tmp$ret$0 = true;
      }
      tmp = tmp$ret$0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(LotPlay).t18 = function () {
    return this.ic_1.rd_1 === this.pc_1.j();
  };
  protoOf(LotPlay).sh = function (i) {
    var c = this.pc_1.o(i);
    if (!this.uc_1[i].l16_1.equals(State_LOT_getInstance()) || !this.ic_1.bl(i))
      return Tap_NOTHING_getInstance();
    // Inline function 'kotlin.let' call
    var it = this.ic_1.k14(i);
    var m = it >= 0 && !this.ic_1.id_1[it] ? it : -1;
    var tmp;
    if (m < 0) {
      // Inline function 'kotlin.intArrayOf' call
      tmp = new Int32Array([i]);
    } else {
      // Inline function 'kotlin.intArrayOf' call
      tmp = new Int32Array([i, m]);
    }
    var both = tmp;
    var tmp$ret$4;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var inductionVariable = 0;
      var last = both.length;
      while (inductionVariable < last) {
        var element = both[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (!this.ic_1.cl(element)) {
          tmp$ret$4 = element;
          break $l$block;
        }
      }
      tmp$ret$4 = null;
    }
    var tmp0_safe_receiver = tmp$ret$4;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      tap$no(both, this, 1.4);
      this.oc_1.l15(Cue_ICE_STEP_getInstance(), this.pc_1.o(tmp0_safe_receiver).wz_1, 1.0, this.pc_1.o(tmp0_safe_receiver).yz_1);
      return Tap_FROZEN_getInstance();
    }
    var tmp$ret$8;
    $l$block_0: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var inductionVariable_0 = 0;
      var last_0 = both.length;
      while (inductionVariable_0 < last_0) {
        var element_0 = both[inductionVariable_0];
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (locked(this, element_0)) {
          tmp$ret$8 = element_0;
          break $l$block_0;
        }
      }
      tmp$ret$8 = null;
    }
    var tmp1_safe_receiver = tmp$ret$8;
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      tap$no(both, this, 1.2);
      var o = this.pc_1.o(this.lc_1.cc_1.o(tmp1_safe_receiver).em_1);
      if (o.u10_1) {
        o.k15(2.4);
        o.j10_1 = 1.0;
      }
      this.oc_1.l15(Cue_NO_SPOT_getInstance(), this.pc_1.o(tmp1_safe_receiver).wz_1, 1.0, this.pc_1.o(tmp1_safe_receiver).yz_1);
      return Tap_LOCKED_getInstance();
    }
    var tmp$ret$12;
    $l$block_1: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var inductionVariable_1 = 0;
      var last_1 = both.length;
      while (inductionVariable_1 < last_1) {
        var element_1 = both[inductionVariable_1];
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        if (this.ic_1.jd_1[element_1] > 0) {
          tmp$ret$12 = element_1;
          break $l$block_1;
        }
      }
      tmp$ret$12 = null;
    }
    var tmp2_safe_receiver = tmp$ret$12;
    if (tmp2_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      if (!(tmp2_safe_receiver === i)) {
        tap$no(both, this, 0.9);
      }
      if (this.uc_1[tmp2_safe_receiver].x16_1 < 0) {
        bump(this, tmp2_safe_receiver);
      }
      return Tap_BLOCKED_getInstance();
    }
    if (!this.ic_1.n14(i)) {
      tap$no(both, this, 1.2);
      var inductionVariable_2 = 0;
      var last_2 = both.length;
      while (inductionVariable_2 < last_2) {
        var k = both[inductionVariable_2];
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        this.pc_1.o(k).j10_1 = 0.5;
      }
      this.oc_1.l15(Cue_NO_SPOT_getInstance(), c.wz_1, 1.0, c.yz_1);
      return this.ic_1.dl() ? Tap_FULL_getInstance() : Tap_PAIR_getInstance();
    }
    var log = new SandLog();
    var inductionVariable_3 = 0;
    var last_3 = both.length;
    while (inductionVariable_3 < last_3) {
      var k_0 = both[inductionVariable_3];
      inductionVariable_3 = inductionVariable_3 + 1 | 0;
      this.pc_1.o(k_0).vz_1 = this.ic_1.hd_1[k_0];
    }
    this.ic_1.vl(i, log);
    this.cd_1.f(new Job(log, i, m));
    var inductionVariable_4 = 0;
    var last_4 = both.length;
    while (inductionVariable_4 < last_4) {
      var k_1 = both[inductionVariable_4];
      inductionVariable_4 = inductionVariable_4 + 1 | 0;
      var r = this.uc_1[k_1];
      var o_0 = this.pc_1.o(k_1);
      r.t16_1 = this.ic_1.od_1[k_1];
      release(this, k_1);
      r.l16_1 = State_WAIT_getInstance();
      r.x16_1 = -1.0;
      r.g17_1 = 0.0;
      o_0.v17(-3.6);
      o_0.k15(-1.1);
    }
    this.oc_1.l15(Cue_TAP_getInstance(), c.wz_1, 1.0, c.yz_1, c.vz_1);
    launch(this);
    return Tap_GO_getInstance();
  };
  protoOf(LotPlay).i11 = function (i) {
    // Inline function 'kotlin.math.max' call
    var b = this.lc_1.cc_1.o(i).cm_1 - this.ic_1.rd_1 | 0;
    return Math.max(0, b);
  };
  protoOf(LotPlay).dk = function (i) {
    var tmp0 = this.i11(i);
    // Inline function 'kotlin.let' call
    var it = this.ic_1.k14(i);
    // Inline function 'kotlin.math.max' call
    var b = it >= 0 && !this.ic_1.id_1[it] ? this.i11(it) : 0;
    return Math.max(tmp0, b);
  };
  protoOf(LotPlay).ck = function (i) {
    var log = new SandLog();
    if (!this.ph() || !this.ic_1.ul(i, log))
      return false;
    this.cd_1.f(new Job(log, i));
    var c = this.pc_1.o(i);
    var r = this.uc_1[i];
    r.t16_1 = this.ic_1.od_1[i];
    c.vz_1 = this.ic_1.hd_1[i];
    c.w10_1 = 0;
    c.v10_1 = false;
    release(this, i);
    r.l16_1 = State_FLY_getInstance();
    r.r16_1 = 0.0;
    r.f17_1 = true;
    r.m16_1 = 0;
    this.yc_1[0] = i;
    r.z16_1 = c.wz_1;
    r.a17_1 = c.yz_1;
    r.b17_1 = c.zz_1;
    r.x16_1 = -1.0;
    r.o16_1 = null;
    this.oc_1.l15(Cue_LIFT_getInstance(), c.wz_1, 1.0, c.yz_1, c.vz_1);
    return true;
  };
  protoOf(LotPlay).i13 = function () {
    var tmp0 = get_indices(this.uc_1);
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var inductionVariable = tmp0.y8_1;
      var last = tmp0.z8_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = element;
          if (this.uc_1[it].l16_1.equals(State_FLY_getInstance())) {
            tmp$ret$0 = element;
            break $l$block;
          }
        }
         while (!(element === last));
      tmp$ret$0 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$0;
    return tmp0_elvis_lhs == null ? -1 : tmp0_elvis_lhs;
  };
  protoOf(LotPlay).j13 = function (i) {
    return this.uc_1[i].r16_1;
  };
  protoOf(LotPlay).ao = function () {
    if (!this.ph() || !this.ic_1.y14())
      return false;
    var log = new SandLog();
    this.ic_1.tl(2, log);
    this.cd_1.f(new Job(log, -1));
    this.oc_1.l15(Cue_CALL_getInstance(), 0.0, this.qc_1.d12(4.0), this.qc_1.e12(4.0));
    return true;
  };
  protoOf(LotPlay).bo = function (seed) {
    if (!this.ph() || !Bots_instance.sl(this.ic_1, seed))
      return false;
    var inductionVariable = 0;
    var last = this.uc_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.uc_1[i].t16_1 = this.ic_1.od_1[i];
      }
       while (inductionVariable <= last);
    this.bd_1 = 0.0;
    this.oc_1.l15(Cue_SHUFFLE_getInstance(), 0.0, 1.0, 13.0);
    return true;
  };
  protoOf(LotPlay).go = function () {
    if (this.zc_1 >= 7)
      return false;
    this.zc_1 = this.zc_1 + 1 | 0;
    var _receiver__tnumb7 = this.ic_1;
    _receiver__tnumb7.pd_1 = _receiver__tnumb7.pd_1 + 1 | 0;
    this.oc_1.l15(Cue_UNLOCK_getInstance(), Yard_instance.ku(this.zc_1), 0.5, -5.25);
    return true;
  };
  protoOf(LotPlay).v13 = function (dt) {
    this.wc_1 = this.wc_1 + dt;
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!this.nc_1.p()) {
      advance(this, dt);
    }
    var inductionVariable = 0;
    var last = this.pc_1.j() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        drive_0(this, i, dt);
      }
       while (inductionVariable <= last);
    launch(this);
    flow(this, dt);
    this.qc_1.l19(dt);
    // Inline function 'com.thanhdesign.sandbusbeach.game.Grains.step' call
    var this_0 = this.rc_1;
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < 1400)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (this_0.o12_1[i_0] >= 0.0) {
          var _array__4zh2yp = this_0.o12_1;
          _array__4zh2yp[i_0] = _array__4zh2yp[i_0] + dt;
          if (this_0.o12_1[i_0] >= this_0.p12_1[i_0] + 0.3) {
            this_0.b16(i_0);
            land(this, i_0);
          }
        }
      }
       while (inductionVariable_0 < 1400);
    var _iterator__ex2g4s = this.pc_1.g();
    while (_iterator__ex2g4s.h()) {
      var c = _iterator__ex2g4s.i();
      if (c.u10_1) {
        c.n15(dt);
      }
    }
    if (this.bd_1 >= 0.0) {
      this.bd_1 = this.bd_1 + dt * 1.5;
      var inductionVariable_1 = 0;
      var last_0 = this.pc_1.j() - 1 | 0;
      if (inductionVariable_1 <= last_0)
        do {
          var i_1 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          if (this.uc_1[i_1].l16_1.equals(State_LOT_getInstance())) {
            var w = (this.pc_1.o(i_1).yz_1 - 1.75) / 24.0 * 0.7;
            if (this.bd_1 > w + 0.15 && !(this.pc_1.o(i_1).vz_1 === this.ic_1.hd_1[i_1])) {
              this.pc_1.o(i_1).vz_1 = this.ic_1.hd_1[i_1];
              this.pc_1.o(i_1).k15(2.4);
              this.oc_1.l15(Cue_PUFF_getInstance(), this.pc_1.o(i_1).wz_1, 1.1, this.pc_1.o(i_1).yz_1, this.pc_1.o(i_1).vz_1);
            }
          }
        }
         while (inductionVariable_1 <= last_0);
      if (this.bd_1 > 1.0)
        this.bd_1 = -1.0;
    }
  };
  protoOf(LotPlay).ln = function (x, z) {
    var best = -1;
    var top = 1.15;
    var inductionVariable = 0;
    var last = this.pc_1.j() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.uc_1[i].l16_1.equals(State_LOT_getInstance()) && this.pc_1.o(i).u10_1) {
          var c = this.pc_1.o(i);
          // Inline function 'kotlin.math.sin' call
          var x_0 = c.zz_1;
          var s = Math.sin(x_0);
          // Inline function 'kotlin.math.cos' call
          var x_1 = c.zz_1;
          var k = -Math.cos(x_1);
          var dx = x - c.wz_1;
          var dz = z - c.yz_1;
          // Inline function 'kotlin.math.abs' call
          var x_2 = dx * s + dz * k;
          var along = Math.abs(x_2) / (c.uz_1.h11_1 / 2);
          // Inline function 'kotlin.math.abs' call
          var x_3 = dx * k - dz * s;
          var across = Math.abs(x_3) / (1.5 / 2);
          // Inline function 'kotlin.math.max' call
          var d = Math.max(along, across);
          // Inline function 'kotlin.math.max' call
          var b = along - 1;
          var tmp0 = Math.max(0.0, b) * c.uz_1.h11_1 / 2;
          // Inline function 'kotlin.math.max' call
          var b_0 = across - 1;
          // Inline function 'kotlin.math.hypot' call
          var y = Math.max(0.0, b_0) * 1.5 / 2;
          // Inline function 'kotlin.math.max' call
          var b_1 = hypot(tmp0, y);
          var soft = Math.max(0.0, b_1);
          var score = d <= 1.0 ? d * 0.4 : 1.0 + soft * 0.3;
          if (score < top) {
            top = score;
            best = i;
          }
        }
      }
       while (inductionVariable <= last);
    return best;
  };
  protoOf(LotPlay).kn = function (x, z) {
    // Inline function 'kotlin.math.abs' call
    var x_0 = z - -5.25;
    if (Math.abs(x_0) > 2.5)
      return -1;
    var tmp0 = numberRangeToNumber(0, 7);
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var inductionVariable = tmp0.y8_1;
      var last = tmp0.z8_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = element;
          // Inline function 'kotlin.math.abs' call
          var x_1 = x - Yard_instance.ku(it);
          if (Math.abs(x_1) < 1.98 / 2) {
            tmp$ret$1 = element;
            break $l$block;
          }
        }
         while (!(element === last));
      tmp$ret$1 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$1;
    return tmp0_elvis_lhs == null ? -1 : tmp0_elvis_lhs;
  };
  function Yard() {
    this.cu_1 = 10.6;
    this.du_1 = 26.6;
    this.eu_1 = 0.72;
    this.fu_1 = -1.78;
    this.gu_1 = -2.95;
    this.hu_1 = -0.78;
    this.iu_1 = -5.25;
    this.ju_1 = 1.98;
  }
  protoOf(Yard).ku = function (i) {
    return (i - 3.5) * 1.98;
  };
  var Yard_instance;
  function Yard_getInstance() {
    return Yard_instance;
  }
  function Companion_19() {
    this.m19_1 = 250;
    this.n19_1 = 2.2;
    this.o19_1 = 0.34;
  }
  protoOf(Companion_19).p19 = function (v, picture) {
    var sand = new Int32Array(10);
    var inductionVariable = 0;
    var last = picture.length;
    while (inductionVariable < last) {
      var c = picture[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      sand[c] = sand[c] + 1 | 0;
    }
    var rows = new Int32Array(10);
    var _iterator__ex2g4s = v.g();
    while (_iterator__ex2g4s.h()) {
      var x = _iterator__ex2g4s.i();
      var _index_0__fvwizt = x.am_1;
      rows[_index_0__fvwizt] = rows[_index_0__fvwizt] + x.zl_1.g11_1 | 0;
    }
    var past = new Int32Array(10);
    var tmp = 0;
    var tmp_0 = v.j();
    var tmp_1 = new Int32Array(tmp_0);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      var c_0 = v.o(tmp_2).am_1;
      var a = past[c_0];
      past[c_0] = past[c_0] + v.o(tmp_2).zl_1.g11_1 | 0;
      tmp_1[tmp_2] = (imul(sand[c_0], past[c_0]) / rows[c_0] | 0) - (imul(sand[c_0], a) / rows[c_0] | 0) | 0;
      tmp = tmp + 1 | 0;
    }
    return tmp_1;
  };
  var Companion_instance_19;
  function Companion_getInstance_19() {
    return Companion_instance_19;
  }
  function Level$load$delegate$lambda(this$0) {
    return function () {
      return Companion_instance_19.p19(this$0.cc_1, this$0.ec_1);
    };
  }
  function Level$_get_load_$ref_eeakoc() {
    return constructCallableReference(function (p0) {
      return p0.a14();
    }, 1, 0, 2);
  }
  function Level(number, vehicles, depots, picture, hard, shape) {
    shape = shape === VOID ? 0 : shape;
    this.bc_1 = number;
    this.cc_1 = vehicles;
    this.dc_1 = depots;
    this.ec_1 = picture;
    this.fc_1 = hard;
    this.gc_1 = shape;
    var tmp = this;
    tmp.hc_1 = lazy(Level$load$delegate$lambda(this));
  }
  protoOf(Level).do = function () {
    return 5;
  };
  protoOf(Level).g19 = function () {
    return this.gc_1 === 250;
  };
  protoOf(Level).a14 = function () {
    var tmp0 = this.hc_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('load', 1, tmp, Level$_get_load_$ref_eeakoc(), null);
    return tmp0.l1();
  };
  function Pack() {
  }
  protoOf(Pack).xb = function (data) {
    var i = new ByteReader(data);
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var size = i.k16();
    var list = ArrayList_init_$Create$_0(size);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var nv = i.i16();
        var nd = i.i16();
        var hard = i.i16();
        var shape = i.i16();
        // Inline function 'kotlin.collections.List' call
        // Inline function 'kotlin.collections.MutableList' call
        var list_0 = ArrayList_init_$Create$_0(nv);
        // Inline function 'kotlin.repeat' call
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < nv)
          do {
            var index_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var x = i.j16() / 1000.0;
            var z = i.k16() / 1000.0;
            var a = i.j16() / 10000.0;
            var b = i.i16();
            var after = i.h16();
            var thaw = i.i16();
            var tie = !((b & 128) === 0) ? i.i16() : -1;
            var tmp$ret$9 = new Vehicle(x, z, a, get_entries_0().o(b & 3), b >> 2 & 15, after, thaw, !((b & 64) === 0), (0 <= tie ? tie <= 127 : false) ? tie : -1, tie > 127 ? tie - 128 | 0 : -1);
            list_0.f(tmp$ret$9);
          }
           while (inductionVariable_0 < nv);
        var vs = list_0;
        // Inline function 'kotlin.collections.List' call
        // Inline function 'kotlin.collections.MutableList' call
        var list_1 = ArrayList_init_$Create$_0(nd);
        // Inline function 'kotlin.repeat' call
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < nd)
          do {
            var index_1 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var tmp$ret$14 = new Depot(i.j16() / 1000.0, i.j16() / 1000.0, i.j16() / 10000.0, i.i16(), i.i16());
            list_1.f(tmp$ret$14);
          }
           while (inductionVariable_1 < nd);
        var ds = list_1;
        var tmp$ret$4 = new Level(index + 1 | 0, vs, ds, picture(i), hard, shape);
        list.f(tmp$ret$4);
      }
       while (inductionVariable < size);
    return list;
  };
  var Pack_instance;
  function Pack_getInstance() {
    return Pack_instance;
  }
  function Vehicle(x, z, angle, size, color, after, thaw, mystery, key, mate) {
    after = after === VOID ? -1 : after;
    thaw = thaw === VOID ? 0 : thaw;
    mystery = mystery === VOID ? false : mystery;
    key = key === VOID ? -1 : key;
    mate = mate === VOID ? -1 : mate;
    this.wl_1 = x;
    this.xl_1 = z;
    this.yl_1 = angle;
    this.zl_1 = size;
    this.am_1 = color;
    this.bm_1 = after;
    this.cm_1 = thaw;
    this.dm_1 = mystery;
    this.em_1 = key;
    this.fm_1 = mate;
    var tmp = this;
    // Inline function 'kotlin.math.sin' call
    var x_0 = this.yl_1;
    tmp.gm_1 = Math.sin(x_0);
    var tmp_0 = this;
    // Inline function 'kotlin.math.cos' call
    var x_1 = this.yl_1;
    tmp_0.hm_1 = -Math.cos(x_1);
  }
  protoOf(Vehicle).j19 = function (z, x) {
    return new Vehicle(x, z, this.yl_1, this.zl_1, this.am_1, this.bm_1, this.cm_1, this.dm_1, this.em_1, this.fm_1);
  };
  protoOf(Vehicle).m17 = function (z, x, $super) {
    x = x === VOID ? this.wl_1 : x;
    return $super === VOID ? this.j19(z, x) : $super.j19.call(this, z, x);
  };
  var static_init_called_9;
  function static_init_9() {
    if (static_init_called_9)
      return Unit_instance;
    static_init_called_9 = true;
    Size_CAR_instance = new Size('CAR', 0, 2, 2.5);
    Size_VAN_instance = new Size('VAN', 1, 3, 3.2);
    Size_BUS_instance = new Size('BUS', 2, 5, 4.0);
  }
  var Size_CAR_instance;
  var Size_VAN_instance;
  var Size_BUS_instance;
  function values_0() {
    static_init_9();
    return [Size_CAR_getInstance(), Size_VAN_getInstance(), Size_BUS_getInstance()];
  }
  function get_entries_0() {
    static_init_9();
    if ($ENTRIES_0 == null)
      $ENTRIES_0 = enumEntries(values_0());
    return $ENTRIES_0;
  }
  var $ENTRIES_0;
  function Size(name, ordinal, rows, length) {
    Enum.call(this, name, ordinal);
    this.g11_1 = rows;
    this.h11_1 = length;
  }
  function Depot(x, z, angle, first, count) {
    this.d13_1 = x;
    this.e13_1 = z;
    this.f13_1 = angle;
    this.g13_1 = first;
    this.h13_1 = count;
  }
  function blockedBy(_this__u8e3s4, o) {
    var half = _this__u8e3s4.zl_1.h11_1 / 2;
    return covers(_this__u8e3s4.wl_1 + _this__u8e3s4.gm_1 * 20, _this__u8e3s4.xl_1 + _this__u8e3s4.hm_1 * 20, _this__u8e3s4.gm_1, _this__u8e3s4.hm_1, half + 20, 0.67499995, o.wl_1, o.xl_1, o.gm_1, o.hm_1, o.zl_1.h11_1 / 2 * 0.985, 0.7275);
  }
  function gapTo(_this__u8e3s4, o) {
    var t = 0.0;
    while (t < 40.0) {
      if (covers(_this__u8e3s4.wl_1 + _this__u8e3s4.gm_1 * t, _this__u8e3s4.xl_1 + _this__u8e3s4.hm_1 * t, _this__u8e3s4.gm_1, _this__u8e3s4.hm_1, _this__u8e3s4.zl_1.h11_1 / 2, 0.67499995, o.wl_1, o.xl_1, o.gm_1, o.hm_1, o.zl_1.h11_1 / 2, 0.7275))
        return t;
      t = t + 0.04;
    }
    return t;
  }
  function covers(ax, az, afx, afz, al, aw, bx, bz, bfx, bfz, bl, bw) {
    var dx = bx - ax;
    var dz = bz - az;
    // Inline function 'kotlin.math.abs' call
    var x = afx * bfx + afz * bfz;
    var c = Math.abs(x);
    // Inline function 'kotlin.math.abs' call
    var x_0 = afx * bfz - afz * bfx;
    var s = Math.abs(x_0);
    // Inline function 'kotlin.math.abs' call
    var x_1 = dx * afx + dz * afz;
    if (Math.abs(x_1) >= al + bl * c + bw * s)
      return false;
    // Inline function 'kotlin.math.abs' call
    var x_2 = dx * afz - dz * afx;
    if (Math.abs(x_2) >= aw + bl * s + bw * c)
      return false;
    // Inline function 'kotlin.math.abs' call
    var x_3 = dx * bfx + dz * bfz;
    if (Math.abs(x_3) >= bl + al * c + aw * s)
      return false;
    // Inline function 'kotlin.math.abs' call
    var x_4 = dx * bfz - dz * bfx;
    if (Math.abs(x_4) >= bw + al * s + aw * c)
      return false;
    return true;
  }
  function Size_CAR_getInstance() {
    static_init_9();
    return Size_CAR_instance;
  }
  function Size_VAN_getInstance() {
    static_init_9();
    return Size_VAN_instance;
  }
  function Size_BUS_getInstance() {
    static_init_9();
    return Size_BUS_instance;
  }
  function Pane(picture, grain) {
    grain = grain === VOID ? 0.3 : grain;
    this.py_1 = picture;
    this.qy_1 = grain;
    var tmp = this;
    // Inline function 'kotlin.math.sin' call
    tmp.ry_1 = Math.sin(0.5061);
    var tmp_0 = this;
    // Inline function 'kotlin.math.cos' call
    tmp_0.sy_1 = Math.cos(0.5061);
    this.ty_1 = 0.0;
    this.uy_1 = 1.75 * this.qy_1 * this.ry_1;
    this.vy_1 = -7.5 - 1.75 * this.qy_1 * this.sy_1;
    this.wy_1 = new Int16Array(4096);
    this.xy_1 = new Int32Array(64);
    var tmp_1 = this;
    var tmp_2 = 0;
    var tmp_3 = new Int32Array(64);
    while (tmp_2 < 64) {
      tmp_3[tmp_2] = 45;
      tmp_2 = tmp_2 + 1 | 0;
    }
    tmp_1.yy_1 = tmp_3;
    this.zy_1 = new Float32Array(64);
    this.az_1 = new Float32Array(64);
    this.bz_1 = true;
    var inductionVariable = 0;
    if (inductionVariable < 45)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 64)
          do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            this.wy_1[imul(x, 64) + y | 0] = toShort(imul(44 - y | 0, 64) + x | 0);
          }
           while (inductionVariable_0 < 64);
      }
       while (inductionVariable < 45);
  }
  protoOf(Pane).nu = function () {
    return this.qy_1;
  };
  protoOf(Pane).ou = function () {
    return this.ry_1;
  };
  protoOf(Pane).pu = function () {
    return this.sy_1;
  };
  protoOf(Pane).k11 = function () {
    return 64 * this.qy_1 / 2;
  };
  protoOf(Pane).j11 = function () {
    return 45 * this.qy_1;
  };
  protoOf(Pane).cz = function (x, y) {
    return this.wy_1[imul(x, 64) + ((this.xy_1[x] + y | 0) & 63) | 0];
  };
  protoOf(Pane).dz = function (x, y) {
    return this.py_1[this.cz(x, y)];
  };
  protoOf(Pane).t14 = function (x, y) {
    var c = this.dz(x, y);
    if (y === 0) {
      this.xy_1[x] = (this.xy_1[x] + 1 | 0) & 63;
    } else {
      var inductionVariable = y;
      var last = this.yy_1[x] - 1 | 0;
      if (inductionVariable < last)
        do {
          var k = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          this.wy_1[imul(x, 64) + ((this.xy_1[x] + k | 0) & 63) | 0] = this.wy_1[imul(x, 64) + (((this.xy_1[x] + k | 0) + 1 | 0) & 63) | 0];
        }
         while (inductionVariable < last);
    }
    var _array__4zh2yp = this.yy_1;
    _array__4zh2yp[x] = _array__4zh2yp[x] - 1 | 0;
    this.zy_1[x] = coerceAtMost_0(this.zy_1[x] + 1.0, 3.9);
    this.bz_1 = true;
    return c;
  };
  protoOf(Pane).e19 = function (a, b) {
    this.wy_1[imul(b, 64) + ((this.xy_1[b] + this.yy_1[b] | 0) & 63) | 0] = this.wy_1[imul(a, 64) + (((this.xy_1[a] + this.yy_1[a] | 0) - 1 | 0) & 63) | 0];
    var _array__4zh2yp = this.yy_1;
    _array__4zh2yp[a] = _array__4zh2yp[a] - 1 | 0;
    var _array__4zh2yp_0 = this.yy_1;
    _array__4zh2yp_0[b] = _array__4zh2yp_0[b] + 1 | 0;
    this.bz_1 = true;
  };
  protoOf(Pane).k19 = function (log) {
    var inductionVariable = 0;
    var last = log.v14_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var o = log.o(i);
        var tmp0_subject = Companion_instance_23.y18(o);
        if (tmp0_subject === 1) {
          this.t14(Companion_instance_23.z18(o), Companion_instance_23.a19(o));
        } else if (tmp0_subject === 2) {
          this.e19(Companion_instance_23.d19(o), Companion_instance_23.z18(o));
        }
      }
       while (inductionVariable < last);
    fill_0(this.zy_1, 0.0);
  };
  protoOf(Pane).l19 = function (dt) {
    var inductionVariable = 0;
    if (inductionVariable < 64)
      do {
        var x = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.zy_1[x] > 0.0) {
          var _array__4zh2yp = this.az_1;
          _array__4zh2yp[x] = _array__4zh2yp[x] + 150.0 * dt;
          // Inline function 'kotlin.math.max' call
          var b = this.zy_1[x] - (9.0 + this.az_1[x]) * dt;
          var tmp$ret$0 = Math.max(0.0, b);
          this.zy_1[x] = tmp$ret$0;
          this.bz_1 = true;
        } else {
          this.az_1[x] = 0.0;
        }
      }
       while (inductionVariable < 64);
  };
  protoOf(Pane).c12 = function (cx) {
    return this.ty_1 + (cx - 64 / 2.0) * this.qy_1;
  };
  protoOf(Pane).d12 = function (h) {
    return this.uy_1 + h * this.qy_1 * this.ry_1;
  };
  protoOf(Pane).e12 = function (h) {
    return this.vy_1 - h * this.qy_1 * this.sy_1;
  };
  function Companion_20() {
    this.q19_1 = 1400;
    this.r19_1 = 0.3;
  }
  var Companion_instance_20;
  function Companion_getInstance_20() {
    return Companion_instance_20;
  }
  function Grains() {
    this.i12_1 = new Int32Array(1400);
    this.j12_1 = new Float32Array(1400);
    this.k12_1 = new Float32Array(1400);
    this.l12_1 = new Float32Array(1400);
    this.m12_1 = new Float32Array(1400);
    this.n12_1 = new Float32Array(1400);
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = new Float32Array(1400);
    while (tmp_0 < 1400) {
      tmp_1[tmp_0] = -1.0;
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.o12_1 = tmp_1;
    this.p12_1 = new Float32Array(1400);
    this.q12_1 = new Int32Array(1400);
    this.r12_1 = new Float32Array(1400);
    this.s12_1 = 0;
    this.t12_1 = 0;
    this.u12_1 = new SplittableRandom(new Long(5, 0));
  }
  protoOf(Grains).c19 = function (c, tint, px, py, pz, along) {
    while (this.o12_1[this.t12_1] >= 0.0)
      this.t12_1 = (this.t12_1 + 1 | 0) % 1400 | 0;
    var i = this.t12_1;
    this.t12_1 = (this.t12_1 + 1 | 0) % 1400 | 0;
    this.s12_1 = this.s12_1 + 1 | 0;
    this.i12_1[i] = c;
    this.q12_1[i] = tint;
    this.j12_1[i] = px;
    this.k12_1[i] = py;
    this.l12_1[i] = pz;
    this.m12_1[i] = this.u12_1.e16();
    this.n12_1[i] = this.u12_1.e16();
    this.p12_1[i] = (0.05 + along / 26.0) * (0.85 + 0.3 * this.u12_1.e16());
    this.o12_1[i] = 0.0;
    this.r12_1[i] = this.u12_1.e16();
  };
  protoOf(Grains).u18 = function () {
    return this.s12_1 < 1320;
  };
  protoOf(Grains).b16 = function (i) {
    this.o12_1[i] = -1.0;
    this.s12_1 = this.s12_1 - 1 | 0;
  };
  function get_LOADS() {
    _init_properties_Pit_kt__jdqru1();
    return LOADS;
  }
  var LOADS;
  function Load(blocks) {
    this.w11_1 = blocks;
    var tmp = this;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator = this.w11_1.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var maxValue = iterator.i().q9_1;
    while (iterator.h()) {
      var v = iterator.i().q9_1;
      if (compareTo_0(maxValue, v) < 0) {
        maxValue = v;
      }
    }
    tmp.x11_1 = maxValue + 1 | 0;
    var tmp_0 = this;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_0 = this.w11_1.g();
    if (!iterator_0.h())
      throw NoSuchElementException_init_$Create$();
    var maxValue_0 = iterator_0.i().r9_1;
    while (iterator_0.h()) {
      var v_0 = iterator_0.i().r9_1;
      if (compareTo_0(maxValue_0, v_0) < 0) {
        maxValue_0 = v_0;
      }
    }
    tmp_0.y11_1 = maxValue_0 + 1 | 0;
    var tmp_1 = this;
    var tmp_2 = 0;
    var tmp_3 = this.x11_1;
    var tmp_4 = new Int32Array(tmp_3);
    while (tmp_2 < tmp_3) {
      var tmp_5 = tmp_2;
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = this.w11_1;
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (element.q9_1 === tmp_5) {
          destination.f(element);
        }
      }
      // Inline function 'kotlin.collections.minOf' call
      var iterator_1 = destination.g();
      if (!iterator_1.h())
        throw NoSuchElementException_init_$Create$();
      var minValue = iterator_1.i().r9_1;
      while (iterator_1.h()) {
        var v_1 = iterator_1.i().r9_1;
        if (compareTo_0(minValue, v_1) > 0) {
          minValue = v_1;
        }
      }
      tmp_4[tmp_5] = minValue;
      tmp_2 = tmp_2 + 1 | 0;
    }
    tmp_1.z11_1 = tmp_4;
  }
  protoOf(Load).h12 = function () {
    return imul(imul(this.w11_1.j(), 8), 8);
  };
  function load(rows) {
    _init_properties_Pit_kt__jdqru1();
    // Inline function 'kotlin.collections.flatMapIndexed' call
    var tmp0 = reversed(rows);
    // Inline function 'kotlin.collections.flatMapIndexedTo' call
    var destination = ArrayList_init_$Create$();
    var index = 0;
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var y = checkIndexOverflow(_unary__edvuaz);
      // Inline function 'kotlin.text.mapIndexedNotNull' call
      // Inline function 'kotlin.text.mapIndexedNotNullTo' call
      var destination_0 = ArrayList_init_$Create$();
      // Inline function 'kotlin.text.forEachIndexed' call
      var index_0 = 0;
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(element)) {
        var item = charSequenceGet(element, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        var _unary__edvuaz_0 = index_0;
        index_0 = _unary__edvuaz_0 + 1 | 0;
        var tmp0_safe_receiver = item === _Char___init__impl__6a9atx(35) ? to(_unary__edvuaz_0, y) : null;
        if (tmp0_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          destination_0.f(tmp0_safe_receiver);
        }
      }
      var list = destination_0;
      addAll(destination, list);
    }
    return new Load(destination);
  }
  function PitSpec(number, goal, colors, loads, floor, hard) {
    this.ll_1 = number;
    this.ml_1 = goal;
    this.nl_1 = colors;
    this.ol_1 = loads;
    this.pl_1 = floor;
    this.ql_1 = hard;
  }
  function spec$s(n, colors, loads, goal, floor, hard) {
    hard = hard === VOID ? 0 : hard;
    return new PitSpec(n, goal, colors, loads, floor, hard);
  }
  function floor($this) {
    if ($this.fk_1.pl_1 === 0)
      return Unit_instance;
    var d = new SplittableRandom(bitwiseXor($this.ik_1, new Long(-554899859, 5)));
    $l$1: do {
      $l$0: do {
        var inductionVariable = 0;
        if (inductionVariable < 8)
          do {
            var bx = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var y = 0;
            while (y < $this.fk_1.pl_1) {
              var c = d.q($this.fk_1.nl_1);
              var tmp0 = $this.fk_1.pl_1 - y | 0;
              // Inline function 'kotlin.math.min' call
              var b = 4 + d.q(5) | 0;
              var h = Math.min(tmp0, b);
              var inductionVariable_0 = y;
              var last = y + h | 0;
              if (inductionVariable_0 < last)
                do {
                  var gy = inductionVariable_0;
                  inductionVariable_0 = inductionVariable_0 + 1 | 0;
                  var inductionVariable_1 = 0;
                  if (inductionVariable_1 < 8)
                    do {
                      var gx = inductionVariable_1;
                      inductionVariable_1 = inductionVariable_1 + 1 | 0;
                      if (!($this.gk_1.t11(imul(bx, 8) + gx | 0, gy) === 0)) {
                        $this.gk_1.s19(imul(bx, 8) + gx | 0, gy, 0);
                      }
                      $this.gk_1.s19(imul(bx, 8) + gx | 0, gy, c + 1 | 0);
                    }
                     while (inductionVariable_1 < 8);
                }
                 while (inductionVariable_0 < last);
              y = y + h | 0;
            }
          }
           while (inductionVariable < 8);
      }
       while (false);
      // Inline function 'kotlin.collections.isNotEmpty' call
      // Inline function 'kotlin.collections.isEmpty' call
      var tmp$ret$1 = !($this.gk_1.p15().length === 0);
    }
     while (tmp$ret$1);
    $this.gk_1.o15();
  }
  function Companion_21() {
    this.th_1 = 3;
    this.uh_1 = 300;
    this.vh_1 = '111191111615111142181211313112121431211612217113331132212114122141223213212123321231112126111121111512212121121111112121121211215411422131131612112217111251112421333122121211112611113111212511112112161121211112112111414211112111211113111113114221222411111112161311112117112151111811223122121112111242';
  }
  protoOf(Companion_21).t19 = function (level, salt) {
    // Inline function 'kotlin.Long.plus' call
    var this_0 = multiply(numberToLong(this.u19(level)), new Long(1000003, 0));
    return add(this_0, fromInt(salt));
  };
  protoOf(Companion_21).xh = function (level, salt, $super) {
    var tmp;
    if (salt === VOID) {
      var tmp0 = '111191111615111142181211313112121431211612217113331132212114122141223213212123321231112126111121111512212121121111112121121211215411422131131612112217111251112421333122121211112611113111212511112112161121211112112111414211112111211113111113114221222411111112161311112117112151111811223122121112111242';
      // Inline function 'kotlin.text.getOrElse' call
      var index = this.u19(level) - 1 | 0;
      var tmp_0;
      if (0 <= index ? index <= (charSequenceLength(tmp0) - 1 | 0) : false) {
        tmp_0 = charSequenceGet(tmp0, index);
      } else {
        tmp_0 = _Char___init__impl__6a9atx(49);
      }
      var tmp$ret$0 = tmp_0;
      tmp = Char__minus_impl_a2frrh(tmp$ret$0, _Char___init__impl__6a9atx(48));
    } else {
      tmp = salt;
    }
    salt = tmp;
    return $super === VOID ? this.t19(level, salt) : $super.t19.call(this, level, salt);
  };
  protoOf(Companion_21).u19 = function (n) {
    return n <= 300 ? n : 101 + (((n - 300 | 0) - 1 | 0) % 200 | 0) | 0;
  };
  protoOf(Companion_21).wh = function (level) {
    var n = this.u19(level);
    var all = get_LOADS().j();
    // Inline function 'kotlin.math.min' call
    var b = n / 80.0;
    var more = Math.min(1.0, b);
    var ripe = n > 20;
    var tmp;
    switch (n) {
      case 1:
        tmp = spec$s(n, 2, 4, 700, 0);
        break;
      case 2:
        tmp = spec$s(n, 2, 8, 1000, 0);
        break;
      case 3:
        tmp = spec$s(n, 3, 8, 1200, 0);
        break;
      case 4:
        tmp = spec$s(n, 3, 12, 1800, 8);
        break;
      case 5:
        tmp = spec$s(n, 5, 12, 2400, 28, 1);
        break;
      case 6:
        tmp = spec$s(n, 3, 12, 2000, 0);
        break;
      case 7:
        tmp = spec$s(n, 4, 12, 2200, 8);
        break;
      case 8:
        tmp = spec$s(n, 4, all, 2400, 16);
        break;
      case 9:
        tmp = spec$s(n, 5, all, 2400, 16);
        break;
      case 10:
        tmp = spec$s(n, 5, all, 2800, 34, 2);
        break;
      default:
        var long = imul(numberToInt(400 * more) / 50 | 0, 50);
        switch (n % 10 | 0) {
          case 0:
            tmp = spec$s(n, 6, all, 3000 + long | 0, 33, 2);
            break;
          case 5:
            tmp = spec$s(n, 6, all, 3000 + long | 0, 28, 1);
            break;
          case 1:
          case 6:
            tmp = spec$s(n, ripe ? 5 : 4, all, 2500 + long | 0, 8);
            break;
          case 2:
          case 7:
            tmp = spec$s(n, 5, all, 2700 + long | 0, ripe ? 20 : 12);
            break;
          case 3:
          case 8:
            tmp = spec$s(n, 5, all, 2800 + long | 0, ripe ? 26 : 18);
            break;
          case 4:
            tmp = spec$s(n, ripe ? 6 : 5, all, 2800 + long | 0, ripe ? 20 : 24);
            break;
          default:
            tmp = spec$s(n, 6, all, 2800 + long | 0, ripe ? 22 : 16);
            break;
        }

        break;
    }
    return tmp;
  };
  var Companion_instance_21;
  function Companion_getInstance_21() {
    return Companion_instance_21;
  }
  function PitGame(spec, seed, pit, start) {
    pit = pit === VOID ? Pit_init_$Create$() : pit;
    start = start === VOID ? true : start;
    this.fk_1 = spec;
    this.gk_1 = pit;
    this.hk_1 = new SplittableRandom(seed);
    this.ik_1 = seed;
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = new Int32Array(3);
    while (tmp_0 < 3) {
      tmp_1[tmp_0] = -1;
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.jk_1 = tmp_1;
    this.kk_1 = new Int32Array(3);
    this.lk_1 = 0;
    this.mk_1 = 0;
    if (start) {
      floor(this);
      this.v15();
    }
  }
  protoOf(PitGame).v15 = function () {
    this.mk_1 = this.mk_1 + 1 | 0;
    this.hk_1 = new SplittableRandom(add(this.ik_1, multiply(numberToLong(this.mk_1), new Long(7919, 0))));
    var inductionVariable = 0;
    if (inductionVariable < 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.jk_1[i] = this.hk_1.q(this.fk_1.ol_1);
        this.kk_1[i] = this.hk_1.q(this.fk_1.nl_1);
      }
       while (inductionVariable < 3);
    if (this.fk_1.nl_1 > 2 && this.kk_1[0] === this.kk_1[1] && this.kk_1[1] === this.kk_1[2]) {
      this.kk_1[2] = ((this.kk_1[2] + 1 | 0) + this.hk_1.q(this.fk_1.nl_1 - 1 | 0) | 0) % this.fk_1.nl_1 | 0;
    }
  };
  protoOf(PitGame).u15 = function (batch) {
    this.mk_1 = batch;
  };
  protoOf(PitGame).w15 = function () {
    var tmp0 = this.jk_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.all' call
      var inductionVariable = 0;
      var last = tmp0.length;
      while (inductionVariable < last) {
        var element = tmp0[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (!(element < 0)) {
          tmp$ret$0 = false;
          break $l$block;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(PitGame).td = function () {
    return this.lk_1 >= this.fk_1.ml_1;
  };
  protoOf(PitGame).c16 = function () {
    var tmp;
    var tmp_0;
    if (!this.td()) {
      var tmp0 = this.jk_1;
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlin.collections.any' call
        var inductionVariable = 0;
        var last = tmp0.length;
        while (inductionVariable < last) {
          var element = tmp0[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          if (element >= 0) {
            tmp$ret$0 = true;
            break $l$block;
          }
        }
        tmp$ret$0 = false;
      }
      tmp_0 = tmp$ret$0;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      var tmp0_0 = this.jk_1;
      var tmp$ret$2;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var inductionVariable_0 = 0;
        var last_0 = tmp0_0.length;
        while (inductionVariable_0 < last_0) {
          var element_0 = tmp0_0[inductionVariable_0];
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (element_0 >= 0 && this.gk_1.v19(get_LOADS().o(element_0))) {
            tmp$ret$2 = false;
            break $l$block_0;
          }
        }
        tmp$ret$2 = true;
      }
      tmp = tmp$ret$2;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(PitGame).w19 = function (bay, x) {
    if (this.jk_1[bay] < 0 || this.gk_1.x15(get_LOADS().o(this.jk_1[bay]), this.kk_1[bay], x, 0) < 0)
      return false;
    this.jk_1[bay] = -1;
    this.lk_1 = this.lk_1 + this.gk_1.d16() | 0;
    if (this.w15()) {
      this.v15();
    }
    return true;
  };
  protoOf(PitGame).nk = function () {
    // Inline function 'kotlin.also' call
    var this_0 = new PitGame(this.fk_1, this.ik_1, this.gk_1.nk(), false);
    var tmp0 = this.jk_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination = this_0.jk_1;
    var endIndex = tmp0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, destination, 0, 0, endIndex);
    var tmp0_0 = this.kk_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_0 = this_0.kk_1;
    var endIndex_0 = tmp0_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = tmp0_0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_0, destination_0, 0, 0, endIndex_0);
    this_0.lk_1 = this.lk_1;
    this_0.mk_1 = this.mk_1;
    return this_0;
  };
  function best($this, g, d, places, blur) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.maxByOrNull' call
      var iterator = places.g();
      if (!iterator.h()) {
        tmp$ret$0 = null;
        break $l$block_0;
      }
      var maxElem = iterator.i();
      if (!iterator.h()) {
        tmp$ret$0 = maxElem;
        break $l$block_0;
      }
      var destruct = maxElem;
      var b = destruct.s9();
      var x = destruct.t9();
      var c = g.nk();
      var before = c.lk_1;
      c.w19(b, x);
      var maxValue = PitBots_instance.x19(c) + (c.lk_1 - before | 0) * 0.12 + d.e16() * blur;
      do {
        var e = iterator.i();
        var b_0 = e.s9();
        var x_0 = e.t9();
        var c_0 = g.nk();
        var before_0 = c_0.lk_1;
        c_0.w19(b_0, x_0);
        var v = PitBots_instance.x19(c_0) + (c_0.lk_1 - before_0 | 0) * 0.12 + d.e16() * blur;
        if (compareTo_0(maxValue, v) < 0) {
          maxElem = e;
          maxValue = v;
        }
      }
       while (iterator.h());
      tmp$ret$0 = maxElem;
    }
    return tmp$ret$0;
  }
  function reach($this, p) {
    var seen = new Int8Array(5120);
    var todo = new Int32Array(5120);
    var out = new Int32Array(11);
    var inductionVariable = 0;
    var last = seen.length - 1 | 0;
    if (inductionVariable <= last)
      $l$loop: do {
        var s = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var c = p.t11(s % 64 | 0, s / 64 | 0);
        if (c === 0 || seen[s] > 0)
          continue $l$loop;
        var n = 0;
        var i = 0;
        var _unary__edvuaz = n;
        n = _unary__edvuaz + 1 | 0;
        todo[_unary__edvuaz] = s;
        seen[s] = 1;
        var lo = 64;
        var hi = 0;
        while (i < n) {
          var _unary__edvuaz_0 = i;
          i = _unary__edvuaz_0 + 1 | 0;
          var q = todo[_unary__edvuaz_0];
          var x = q % 64 | 0;
          var y = q / 64 | 0;
          // Inline function 'kotlin.math.min' call
          var a = lo;
          lo = Math.min(a, x);
          // Inline function 'kotlin.math.max' call
          var a_0 = hi;
          hi = Math.max(a_0, x);
          // Inline function 'kotlin.math.max' call
          var b = y - 1 | 0;
          var inductionVariable_0 = Math.max(0, b);
          // Inline function 'kotlin.math.min' call
          var b_0 = y + 1 | 0;
          var last_0 = Math.min(79, b_0);
          if (inductionVariable_0 <= last_0)
            do {
              var v = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              // Inline function 'kotlin.math.max' call
              var b_1 = x - 1 | 0;
              var inductionVariable_1 = Math.max(0, b_1);
              // Inline function 'kotlin.math.min' call
              var b_2 = x + 1 | 0;
              var last_1 = Math.min(63, b_2);
              if (inductionVariable_1 <= last_1)
                do {
                  var u = inductionVariable_1;
                  inductionVariable_1 = inductionVariable_1 + 1 | 0;
                  var j = imul(v, 64) + u | 0;
                  if (seen[j] < 1 && p.t11(u, v) === c) {
                    seen[j] = 1;
                    var _unary__edvuaz_1 = n;
                    n = _unary__edvuaz_1 + 1 | 0;
                    todo[_unary__edvuaz_1] = j;
                  }
                }
                 while (!(u === last_1));
            }
             while (!(v === last_0));
        }
        // Inline function 'kotlin.let' call
        var it = (hi - lo | 0) + 1 | 0;
        var w = lo === 0 || hi === 63 ? it : imul(it, 3) / 4 | 0;
        var tmp = c - 1 | 0;
        // Inline function 'kotlin.math.max' call
        var a_1 = out[c - 1 | 0];
        out[tmp] = Math.max(a_1, w);
      }
       while (inductionVariable <= last);
    return out;
  }
  function PitBots() {
  }
  protoOf(PitBots).fl = function (g, d) {
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 60)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var b = d.q(3);
        if (g.jk_1[b] >= 0) {
          var l = get_LOADS().o(g.jk_1[b]);
          var x = d.q((64 - imul(l.x11_1, 8) | 0) + 1 | 0);
          if (g.gk_1.g12(l, x) >= 0)
            return to(b, x);
        }
      }
       while (inductionVariable < 60);
    return firstOrNull_0(this.y19(g, 1));
  };
  protoOf(PitBots).y19 = function (g, grid) {
    var o = ArrayList_init_$Create$();
    var inductionVariable = 0;
    if (inductionVariable < 3)
      do {
        var b = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (g.jk_1[b] >= 0) {
          var l = get_LOADS().o(g.jk_1[b]);
          var x = 0;
          while (x <= (64 - imul(l.x11_1, 8) | 0)) {
            if (g.gk_1.g12(l, x) >= 0) {
              // Inline function 'kotlin.collections.plusAssign' call
              var element = to(b, x);
              o.f(element);
            }
            x = x + grid | 0;
          }
        }
      }
       while (inductionVariable < 3);
    return o;
  };
  protoOf(PitBots).im = function (g, d, grid, blur) {
    return best(this, g, d, this.y19(g, grid), blur);
  };
  protoOf(PitBots).x19 = function (g) {
    var p = g.gk_1;
    var top = 0;
    var inductionVariable = 0;
    if (inductionVariable < 64)
      do {
        var x = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var y = 80;
        while (y > 0 && p.t11(x, y - 1 | 0) === 0) {
          y = y - 1 | 0;
        }
        var tmp0 = top;
        // Inline function 'kotlin.math.max' call
        var b = y;
        top = Math.max(tmp0, b);
      }
       while (inductionVariable < 64);
    var wide = reach(this, p);
    var s = 0.0;
    var inductionVariable_0 = 0;
    var last = g.fk_1.nl_1;
    if (inductionVariable_0 < last)
      do {
        var c = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        s = s + imul(wide[c], wide[c]) * 0.018;
      }
       while (inductionVariable_0 < last);
    var tmp = s - p.q11_1 * 0.02;
    // Inline function 'kotlin.math.max' call
    var b_0 = top - 40 | 0;
    return tmp - Math.max(0, b_0) * 1.6;
  };
  var PitBots_instance;
  function PitBots_getInstance() {
    return PitBots_instance;
  }
  function Pit_init_$Init$($this) {
    Pit.call($this, new Int8Array(5120), new Int32Array(64));
    return $this;
  }
  function Pit_init_$Create$() {
    return Pit_init_$Init$(objectCreate(protoOf(Pit)));
  }
  function grain($this, i, c) {
    return toByte(c | ((imul(i, 40503) ^ imul(i >> 5, 9973)) >> 6 & 7) << 4);
  }
  function measure($this) {
    var inductionVariable = 0;
    if (inductionVariable < 64)
      do {
        var x = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var y = 80;
        while (y > 0 && $this.l11_1[imul(y - 1 | 0, 64) + x | 0] === 0) {
          y = y - 1 | 0;
        }
        $this.m11_1[x] = y;
      }
       while (inductionVariable < 64);
  }
  function restNow($this, l, x) {
    if (x < 0 || (x + imul(l.x11_1, 8) | 0) > 64)
      return -1;
    var y = 0;
    var inductionVariable = 0;
    var last = l.x11_1;
    if (inductionVariable < last)
      do {
        var c = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 8)
          do {
            var g = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var tmp0 = y;
            // Inline function 'kotlin.math.max' call
            var b = $this.m11_1[(x + imul(c, 8) | 0) + g | 0] - imul(l.z11_1[c], 8) | 0;
            y = Math.max(tmp0, b);
          }
           while (inductionVariable_0 < 8);
      }
       while (inductionVariable < last);
    return (y + imul(l.y11_1, 8) | 0) > 80 ? -1 : y;
  }
  function Companion_22() {
    this.s15_1 = 6;
  }
  protoOf(Companion_22).t15 = function (s) {
    var p = Pit_init_$Create$();
    var i = 0;
    var at = 0;
    while (i < s.length) {
      var _unary__edvuaz = i;
      i = _unary__edvuaz + 1 | 0;
      var c = Char__minus_impl_a2frrh(charCodeAt(s, _unary__edvuaz), _Char___init__impl__6a9atx(97));
      if (!(0 <= c ? c <= 10 : false))
        return null;
      var n = 0;
      while (i < s.length && isDigit(charCodeAt(s, i))) {
        var tmp = imul(n, 10);
        var _unary__edvuaz_0 = i;
        i = _unary__edvuaz_0 + 1 | 0;
        n = tmp + Char__minus_impl_a2frrh(charCodeAt(s, _unary__edvuaz_0), _Char___init__impl__6a9atx(48)) | 0;
      }
      // Inline function 'kotlin.math.max' call
      var b = n;
      n = Math.max(1, b);
      if ((at + n | 0) > 5120)
        return null;
      if (c > 0) {
        var inductionVariable = at;
        var last = at + n | 0;
        if (inductionVariable < last)
          do {
            var k = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            p.l11_1[k] = grain(p, k, c);
            p.q11_1 = p.q11_1 + 1 | 0;
          }
           while (inductionVariable < last);
      }
      at = at + n | 0;
    }
    measure(p);
    return at === 5120 ? p : null;
  };
  var Companion_instance_22;
  function Companion_getInstance_22() {
    return Companion_instance_22;
  }
  function Pit(cell, heights) {
    this.l11_1 = cell;
    this.m11_1 = heights;
    this.n11_1 = 0;
    this.o11_1 = new Int32Array(80);
    this.p11_1 = false;
    this.q11_1 = 0;
    this.r11_1 = new Int32Array(5120);
    this.s11_1 = new Int32Array(5120);
  }
  protoOf(Pit).nk = function () {
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = this.l11_1.slice();
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$2 = this.m11_1.slice();
    // Inline function 'kotlin.also' call
    var this_0 = new Pit(tmp, tmp$ret$2);
    this_0.n11_1 = this.n11_1;
    this_0.p11_1 = this.p11_1;
    this_0.q11_1 = this.q11_1;
    var tmp_0 = this_0;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp_0.o11_1 = this.o11_1.slice();
    return this_0;
  };
  protoOf(Pit).t11 = function (x, y) {
    return this.l11_1[imul(y, 64) + x | 0] & 15;
  };
  protoOf(Pit).u11 = function (x, y) {
    return this.l11_1[imul(y, 64) + x | 0] >> 4;
  };
  protoOf(Pit).s19 = function (x, y, c) {
    var i = imul(y, 64) + x | 0;
    if (this.l11_1[i] === 0 && c > 0) {
      this.q11_1 = this.q11_1 + 1 | 0;
    } else if (this.l11_1[i] > 0 && c === 0) {
      this.q11_1 = this.q11_1 - 1 | 0;
    }
    this.l11_1[i] = c === 0 ? 0 : grain(this, i, c);
    this.o11_1[y] = this.n11_1;
    this.p11_1 = true;
  };
  protoOf(Pit).o15 = function () {
    var moved = false;
    this.n11_1 = this.n11_1 + 1 | 0;
    var left = (this.n11_1 & 1) === 0;
    var inductionVariable = 1;
    if (inductionVariable < 80)
      $l$loop: do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.o11_1[y] < (this.n11_1 - 1 | 0) && this.o11_1[y - 1 | 0] < (this.n11_1 - 1 | 0))
          continue $l$loop;
        var row = imul(y, 64);
        var under = row - 64 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 64)
          $l$loop_0: do {
            var k = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var x = left ? k : 63 - k | 0;
            var c = this.l11_1[row + x | 0];
            if (c === 0)
              continue $l$loop_0;
            var to = -1;
            if (this.l11_1[under + x | 0] === 0)
              to = under + x | 0;
            else {
              var a = (((x + y | 0) + this.n11_1 | 0) & 1) === 0 ? -1 : 1;
              var inductionVariable_1 = 0;
              if (inductionVariable_1 <= 1)
                $l$loop_1: do {
                  var s = inductionVariable_1;
                  inductionVariable_1 = inductionVariable_1 + 1 | 0;
                  var n = x + (s === 0 ? a : -a | 0) | 0;
                  if ((0 <= n ? n < 64 : false) && this.l11_1[under + n | 0] === 0 && this.l11_1[row + n | 0] === 0) {
                    to = under + n | 0;
                    break $l$loop_1;
                  }
                }
                 while (inductionVariable_1 <= 1);
            }
            if (to >= 0) {
              this.l11_1[to] = c;
              this.l11_1[row + x | 0] = 0;
              moved = true;
              this.o11_1[y] = this.n11_1;
              this.o11_1[y - 1 | 0] = this.n11_1;
            }
          }
           while (inductionVariable_0 < 64);
      }
       while (inductionVariable < 80);
    this.p11_1 = moved;
    return moved;
  };
  protoOf(Pit).g12 = function (l, x) {
    measure(this);
    return restNow(this, l, x);
  };
  protoOf(Pit).v19 = function (l) {
    measure(this);
    var inductionVariable = 0;
    var last = 64 - imul(l.x11_1, 8) | 0;
    if (inductionVariable <= last)
      do {
        var x = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (restNow(this, l, x) >= 0)
          return true;
      }
       while (!(x === last));
    return false;
  };
  protoOf(Pit).x15 = function (l, c, x, y) {
    var low = this.g12(l, x);
    if (low < 0)
      return -1;
    // Inline function 'kotlin.math.max' call
    var tmp0 = Math.max(low, y);
    // Inline function 'kotlin.math.min' call
    var b = 80 - imul(l.y11_1, 8) | 0;
    var at = Math.min(tmp0, b);
    var _iterator__ex2g4s = l.w11_1.g();
    while (_iterator__ex2g4s.h()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.i();
      var bx = _destruct__k2r9zo.s9();
      var by = _destruct__k2r9zo.t9();
      var inductionVariable = 0;
      if (inductionVariable < 8)
        do {
          var gy = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var inductionVariable_0 = 0;
          if (inductionVariable_0 < 8)
            do {
              var gx = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              this.s19((x + imul(bx, 8) | 0) + gx | 0, (at + imul(by, 8) | 0) + gy | 0, c + 1 | 0);
            }
             while (inductionVariable_0 < 8);
        }
         while (inductionVariable < 8);
    }
    return at;
  };
  protoOf(Pit).p15 = function () {
    fill(this.r11_1, 0);
    var out = new Int32Array(0);
    var id = 0;
    var inductionVariable = 0;
    if (inductionVariable < 80)
      $l$loop: do {
        var y0 = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var s = imul(y0, 64);
        var c = this.l11_1[s] & 15;
        if (c === 0 || !(this.r11_1[s] === 0))
          continue $l$loop;
        id = id + 1 | 0;
        var n = 0;
        var i = 0;
        var _unary__edvuaz = n;
        n = _unary__edvuaz + 1 | 0;
        this.s11_1[_unary__edvuaz] = s;
        this.r11_1[s] = id;
        var across = false;
        while (i < n) {
          var _unary__edvuaz_0 = i;
          i = _unary__edvuaz_0 + 1 | 0;
          var q = this.s11_1[_unary__edvuaz_0];
          var x = q % 64 | 0;
          var y = q / 64 | 0;
          if (x === 63)
            across = true;
          // Inline function 'kotlin.math.max' call
          var b = y - 1 | 0;
          var inductionVariable_0 = Math.max(0, b);
          // Inline function 'kotlin.math.min' call
          var b_0 = y + 1 | 0;
          var last = Math.min(79, b_0);
          if (inductionVariable_0 <= last)
            do {
              var v = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              // Inline function 'kotlin.math.max' call
              var b_1 = x - 1 | 0;
              var inductionVariable_1 = Math.max(0, b_1);
              // Inline function 'kotlin.math.min' call
              var b_2 = x + 1 | 0;
              var last_0 = Math.min(63, b_2);
              if (inductionVariable_1 <= last_0)
                do {
                  var u = inductionVariable_1;
                  inductionVariable_1 = inductionVariable_1 + 1 | 0;
                  var j = imul(v, 64) + u | 0;
                  if (this.r11_1[j] === 0 && (this.l11_1[j] & 15) === c) {
                    this.r11_1[j] = id;
                    var _unary__edvuaz_1 = n;
                    n = _unary__edvuaz_1 + 1 | 0;
                    this.s11_1[_unary__edvuaz_1] = j;
                  }
                }
                 while (!(u === last_0));
            }
             while (!(v === last));
        }
        if (across) {
          var tmp0 = out;
          // Inline function 'kotlin.collections.plus' call
          var elements = copyOf(this.s11_1, n);
          out = primitiveArrayConcat([tmp0, elements]);
        }
      }
       while (inductionVariable < 80);
    return out;
  };
  protoOf(Pit).r15 = function (g) {
    var inductionVariable = 0;
    var last = g.length;
    while (inductionVariable < last) {
      var i = g[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (this.l11_1[i] > 0) {
        this.l11_1[i] = 0;
        this.q11_1 = this.q11_1 - 1 | 0;
        this.o11_1[i / 64 | 0] = this.n11_1;
      }
    }
    this.p11_1 = true;
  };
  protoOf(Pit).z15 = function (y) {
    var n = 0;
    var o = new Int32Array(5120);
    var inductionVariable = imul(y, 64);
    var last = this.l11_1.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.l11_1[i] > 0) {
          var _unary__edvuaz = n;
          n = _unary__edvuaz + 1 | 0;
          o[_unary__edvuaz] = i;
        }
      }
       while (inductionVariable < last);
    return copyOf(o, n);
  };
  protoOf(Pit).a16 = function (c) {
    // Inline function 'kotlin.collections.count' call
    var count = 0;
    var indexedObject = this.l11_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var element = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if ((element & 15) === (c + 1 | 0)) {
        count = count + 1 | 0;
      }
    }
    return count;
  };
  protoOf(Pit).d16 = function () {
    var got = 0;
    while (true) {
      var k = 0;
      $l$loop: while (true) {
        var tmp;
        if (this.o15()) {
          var _unary__edvuaz = k;
          k = _unary__edvuaz + 1 | 0;
          tmp = _unary__edvuaz < 400;
        } else {
          tmp = false;
        }
        if (!tmp) {
          break $l$loop;
        }
        if ((k % 6 | 0) === 0) {
          var b = this.p15();
          // Inline function 'kotlin.collections.isNotEmpty' call
          // Inline function 'kotlin.collections.isEmpty' call
          if (!(b.length === 0)) {
            this.r15(b);
            got = got + b.length | 0;
          }
        }
      }
      var b_0 = this.p15();
      // Inline function 'kotlin.collections.isEmpty' call
      if (b_0.length === 0)
        return got;
      this.r15(b_0);
      got = got + b_0.length | 0;
    }
  };
  protoOf(Pit).hn = function () {
    var o = StringBuilder_init_$Create$_0();
    var i = 0;
    while (i < this.l11_1.length) {
      var c = this.l11_1[i] & 15;
      var n = 1;
      while ((i + n | 0) < this.l11_1.length && (this.l11_1[i + n | 0] & 15) === c) {
        n = n + 1 | 0;
      }
      o.f6(Char__plus_impl_qi7pgj(_Char___init__impl__6a9atx(97), c));
      if (n > 1) {
        o.v6(n);
      }
      i = i + n | 0;
    }
    return o.toString();
  };
  var properties_initialized_Pit_kt_rahqc5;
  function _init_properties_Pit_kt__jdqru1() {
    if (!properties_initialized_Pit_kt_rahqc5) {
      properties_initialized_Pit_kt_rahqc5 = true;
      LOADS = listOf_0([load(['##']), load(['#', '#']), load(['##', '##']), load(['###']), load(['##', '#.']), load(['##', '.#']), load(['#.', '##']), load(['.#', '##']), load(['.#.', '###']), load(['###', '.#.']), load(['##.', '.##']), load(['.##', '##.']), load(['#..', '###']), load(['..#', '###']), load(['####']), load(['#', '#', '#'])]);
    }
  }
  function add_1($this, v) {
    if ($this.v14_1 === $this.u14_1.length)
      $this.u14_1 = copyOf($this.u14_1, imul($this.v14_1, 2));
    var tmp = $this.u14_1;
    var _unary__edvuaz = $this.v14_1;
    $this.v14_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = v;
  }
  function Companion_23() {
    this.v18_1 = 0;
    this.w18_1 = 1;
    this.x18_1 = 2;
  }
  protoOf(Companion_23).y18 = function (op) {
    return op >>> 28 | 0;
  };
  protoOf(Companion_23).z18 = function (op) {
    return op & 255;
  };
  protoOf(Companion_23).b19 = function (op) {
    return op >> 8 & 255;
  };
  protoOf(Companion_23).d19 = function (op) {
    return op >> 8 & 255;
  };
  protoOf(Companion_23).a19 = function (op) {
    return op >> 16 & 255;
  };
  var Companion_instance_23;
  function Companion_getInstance_23() {
    return Companion_instance_23;
  }
  function SandLog() {
    this.u14_1 = new Int32Array(512);
    this.v14_1 = 0;
  }
  protoOf(SandLog).w14 = function (x, y, car) {
    return add_1(this, 268435456 | y << 16 | car << 8 | x);
  };
  protoOf(SandLog).e19 = function (from, to) {
    return add_1(this, 536870912 | from << 8 | to);
  };
  protoOf(SandLog).x14 = function () {
    return add_1(this, 0);
  };
  protoOf(SandLog).o = function (i) {
    return this.u14_1[i];
  };
  function picture(_this__u8e3s4) {
    var p = new Int8Array(2880);
    var i = 0;
    while (i < p.length) {
      var b = _this__u8e3s4.i16();
      // Inline function 'kotlin.let' call
      var it = b & 15;
      var n = it === 0 ? _this__u8e3s4.i16() + 16 | 0 : it;
      fill_1(p, toByte(b >> 4), i, i + n | 0);
      i = i + n | 0;
    }
    return p;
  }
  function Sand_init_$Init$(picture, $this) {
    var tmp = new Int8Array(4096);
    var tmp_0 = new Int32Array(64);
    var tmp_1 = 0;
    var tmp_2 = new Int32Array(64);
    while (tmp_1 < 64) {
      tmp_2[tmp_1] = 45;
      tmp_1 = tmp_1 + 1 | 0;
    }
    Sand.call($this, tmp, tmp_0, tmp_2, new Int32Array(10), new Int32Array(10));
    var inductionVariable = 0;
    if (inductionVariable < 45)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 64)
          do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var c = picture[imul(44 - y | 0, 64) + x | 0];
            $this.c14_1[imul(x, 64) + y | 0] = c;
            var _array__4zh2yp = $this.g14_1;
            _array__4zh2yp[c] = _array__4zh2yp[c] + 1 | 0;
            if (y === 0) {
              var _array__4zh2yp_0 = $this.f14_1;
              _array__4zh2yp_0[c] = _array__4zh2yp_0[c] + 1 | 0;
            }
          }
           while (inductionVariable_0 < 64);
      }
       while (inductionVariable < 45);
    $this.h14_1 = 2880;
    return $this;
  }
  function Sand_init_$Create$(picture) {
    return Sand_init_$Init$(picture, objectCreate(protoOf(Sand)));
  }
  function Companion_24() {
    Companion_instance_24 = this;
    this.q14_1 = 64;
    this.r14_1 = 2;
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = new Int32Array(64);
    while (tmp_0 < 64) {
      var tmp_2 = tmp_0;
      tmp_1[tmp_2] = (tmp_2 % 2 | 0) === 0 ? 32 + (tmp_2 / 2 | 0) | 0 : 31 - (tmp_2 / 2 | 0) | 0;
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.s14_1 = tmp_1;
  }
  var Companion_instance_24;
  function Companion_getInstance_24() {
    if (Companion_instance_24 == null)
      new Companion_24();
    return Companion_instance_24;
  }
  function Sand(cell, base, height, edge, left) {
    Companion_getInstance_24();
    this.c14_1 = cell;
    this.d14_1 = base;
    this.e14_1 = height;
    this.f14_1 = edge;
    this.g14_1 = left;
    this.h14_1 = 0;
  }
  protoOf(Sand).nk = function () {
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = this.c14_1.slice();
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = this.d14_1.slice();
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = this.e14_1.slice();
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_2 = this.f14_1.slice();
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$8 = this.g14_1.slice();
    // Inline function 'kotlin.also' call
    var this_0 = new Sand(tmp, tmp_0, tmp_1, tmp_2, tmp$ret$8);
    this_0.h14_1 = this.h14_1;
    return this_0;
  };
  protoOf(Sand).t11 = function (x, y) {
    return this.c14_1[imul(x, 64) + ((this.d14_1[x] + y | 0) & 63) | 0];
  };
  protoOf(Sand).a15 = function (x) {
    return this.e14_1[x] === 0 ? -1 : this.t11(x, 0);
  };
  protoOf(Sand).z14 = function (x) {
    var c = this.a15(x);
    this.d14_1[x] = (this.d14_1[x] + 1 | 0) & 63;
    var _array__4zh2yp = this.e14_1;
    _array__4zh2yp[x] = _array__4zh2yp[x] - 1 | 0;
    var _array__4zh2yp_0 = this.g14_1;
    _array__4zh2yp_0[c] = _array__4zh2yp_0[c] - 1 | 0;
    this.h14_1 = this.h14_1 - 1 | 0;
    var _array__4zh2yp_1 = this.f14_1;
    _array__4zh2yp_1[c] = _array__4zh2yp_1[c] - 1 | 0;
    var n = this.a15(x);
    if (n >= 0) {
      var _array__4zh2yp_2 = this.f14_1;
      _array__4zh2yp_2[n] = _array__4zh2yp_2[n] + 1 | 0;
    }
    return c;
  };
  protoOf(Sand).t14 = function (x, y) {
    if (y === 0)
      return this.z14(x);
    var c = this.t11(x, y);
    var inductionVariable = y;
    var last = this.e14_1[x] - 1 | 0;
    if (inductionVariable < last)
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.c14_1[imul(x, 64) + ((this.d14_1[x] + k | 0) & 63) | 0] = toByte(this.t11(x, k + 1 | 0));
      }
       while (inductionVariable < last);
    var _array__4zh2yp = this.e14_1;
    _array__4zh2yp[x] = _array__4zh2yp[x] - 1 | 0;
    var _array__4zh2yp_0 = this.g14_1;
    _array__4zh2yp_0[c] = _array__4zh2yp_0[c] - 1 | 0;
    this.h14_1 = this.h14_1 - 1 | 0;
    return c;
  };
  protoOf(Sand).e19 = function (from, to) {
    var c = this.t11(from, this.e14_1[from] - 1 | 0);
    if (this.e14_1[from] === 1) {
      var _array__4zh2yp = this.f14_1;
      _array__4zh2yp[c] = _array__4zh2yp[c] - 1 | 0;
    }
    var _array__4zh2yp_0 = this.e14_1;
    _array__4zh2yp_0[from] = _array__4zh2yp_0[from] - 1 | 0;
    this.c14_1[imul(to, 64) + ((this.d14_1[to] + this.e14_1[to] | 0) & 63) | 0] = toByte(c);
    if (this.e14_1[to] === 0) {
      var _array__4zh2yp_1 = this.f14_1;
      _array__4zh2yp_1[c] = _array__4zh2yp_1[c] + 1 | 0;
    }
    var _array__4zh2yp_2 = this.e14_1;
    _array__4zh2yp_2[to] = _array__4zh2yp_2[to] + 1 | 0;
  };
  protoOf(Sand).b15 = function (log) {
    var moved = false;
    var inductionVariable = 0;
    if (inductionVariable < 63)
      do {
        var x = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var d = this.e14_1[x] - this.e14_1[x + 1 | 0] | 0;
        if (d > 2) {
          this.e19(x, x + 1 | 0);
          if (log == null)
            null;
          else {
            log.e19(x, x + 1 | 0);
          }
          moved = true;
        } else if (d < -2) {
          this.e19(x + 1 | 0, x);
          if (log == null)
            null;
          else {
            log.e19(x + 1 | 0, x);
          }
          moved = true;
        }
      }
       while (inductionVariable < 63);
    return moved;
  };
  function Trip_0(legs, half, spot, start, side, away) {
    spot = spot === VOID ? -1 : spot;
    start = start === VOID ? 0.0 : start;
    side = side === VOID ? 0.7095 : side;
    away = away === VOID ? false : away;
    this.y17_1 = legs;
    this.z17_1 = half;
    this.a18_1 = spot;
    this.b18_1 = start;
    this.c18_1 = side;
    this.d18_1 = away;
    var tmp = this;
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s = this.y17_1.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp_0 = sum;
      sum = tmp_0 + element.g1a_1;
    }
    tmp.e18_1 = sum;
    this.f18_1 = 0;
    this.g18_1 = false;
    this.h18_1 = 0.0;
    this.i18_1 = 0.0;
    this.j18_1 = 0.0;
    this.k18_1 = 0.0;
    this.l18_1 = false;
  }
  protoOf(Trip_0).f19 = function (clock) {
    var t = coerceIn_0(clock - this.b18_1, 0.0, this.e18_1);
    var i = 0;
    while (i < (this.y17_1.j() - 1 | 0) && t > this.y17_1.o(i).g1a_1) {
      t = t - this.y17_1.o(i).g1a_1;
      i = i + 1 | 0;
    }
    var l = this.y17_1.o(i);
    l.z19_1.u1a(l.i1a(t), this.z17_1 * 2 * 0.56);
    this.h18_1 = l.z19_1.r1a_1;
    this.i18_1 = l.z19_1.s1a_1;
    this.j18_1 = l.b1a_1 ? l.z19_1.t1a_1 + 3.141592653589793 : l.z19_1.t1a_1;
    this.k18_1 = clock < this.b18_1 || clock > this.b18_1 + this.e18_1 ? 0.0 : l.v1a(t);
    this.l18_1 = l.b1a_1;
  };
  function Path(trip, x, z, fx, fz, v) {
    this.w1a_1 = trip;
    this.x1a_1 = x;
    this.y1a_1 = z;
    this.z1a_1 = fx;
    this.a1b_1 = fz;
    this.b1b_1 = v;
  }
  function sample($this, t, clock, n) {
    var p = new Path(t, new Float32Array(n), new Float32Array(n), new Float32Array(n), new Float32Array(n), new Float32Array(n));
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        t.f19(clock + k * 0.016666668);
        p.x1a_1[k] = t.h18_1;
        p.y1a_1[k] = t.i18_1;
        // Inline function 'kotlin.math.sin' call
        var x = t.j18_1;
        var tmp$ret$0 = Math.sin(x);
        p.z1a_1[k] = tmp$ret$0;
        // Inline function 'kotlin.math.cos' call
        var x_0 = t.j18_1;
        var tmp$ret$1 = Math.cos(x_0);
        p.a1b_1[k] = -tmp$ret$1;
        p.b1b_1[k] = t.k18_1;
      }
       while (inductionVariable < n);
    return p;
  }
  function clean($this, t, still, key) {
    if (!(t.f18_1 === key)) {
      t.f18_1 = key;
      t.g18_1 = $this.c1b(t, still);
    }
    return t.g18_1;
  }
  function free($this, me, wait, others, far) {
    var last = me.x1a_1.length - 1 | 0;
    var h = me.w1a_1.z17_1;
    var _iterator__ex2g4s = others.g();
    while (_iterator__ex2g4s.h()) {
      var o = _iterator__ex2g4s.i();
      var g = o.w1a_1.z17_1;
      var inductionVariable = 0;
      if (inductionVariable < far)
        $l$loop_0: do {
          var n = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (o.w1a_1.d18_1 && n >= o.x1a_1.length || (me.w1a_1.d18_1 && (n - wait | 0) > last))
            break $l$loop_0;
          // Inline function 'kotlin.math.min' call
          var b = o.x1a_1.length - 1 | 0;
          var k = Math.min(n, b);
          var i = coerceIn(n - wait | 0, 0, last);
          var dx = o.x1a_1[k] - me.x1a_1[i];
          var dz = o.y1a_1[k] - me.y1a_1[i];
          var r = h + g + me.w1a_1.c18_1 + o.w1a_1.c18_1 + 0.9;
          if (dx * dx + dz * dz >= r * r)
            continue $l$loop_0;
          if (covers(me.x1a_1[i], me.y1a_1[i], me.z1a_1[i], me.a1b_1[i], h + 0.05 + me.b1b_1[i] * 0.016666668 / 2, me.w1a_1.c18_1 + 0.03, o.x1a_1[k], o.y1a_1[k], o.z1a_1[k], o.a1b_1[k], g + 0.05 + o.b1b_1[k] * 0.016666668 / 2, o.w1a_1.c18_1 + 0.03))
            return false;
        }
         while (inductionVariable < far);
    }
    return true;
  }
  function Companion_25() {
    this.d1b_1 = 0.7095;
    this.e1b_1 = 0.016666668;
    this.f1b_1 = 3;
    this.g1b_1 = 24;
  }
  var Companion_instance_25;
  function Companion_getInstance_25() {
    return Companion_instance_25;
  }
  function sam$kotlin_Comparator$0_3(function_0) {
    this.h1b_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_3).b7 = function (a, b) {
    return this.h1b_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_3).compare = function (a, b) {
    return this.b7(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_3).b2 = function () {
    return this.h1b_1;
  };
  protoOf(sam$kotlin_Comparator$0_3).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.b2(), other.b2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_3).hashCode = function () {
    return hashCode_0(this.b2());
  };
  function Traffic$plan$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = a.e18_1;
    var tmp$ret$2 = b.e18_1;
    return compareValues(tmp, tmp$ret$2);
  }
  function Traffic() {
    this.t17_1 = 0;
  }
  protoOf(Traffic).c1b = function (t, still) {
    var _iterator__ex2g4s = t.y17_1.g();
    while (_iterator__ex2g4s.h()) {
      var l = _iterator__ex2g4s.i();
      var s = 0.0;
      $l$loop: while (true) {
        l.z19_1.u1a(s, t.z17_1 * 2 * 0.56);
        var k = l.z19_1;
        // Inline function 'kotlin.math.sin' call
        var x = k.t1a_1;
        var fx = Math.sin(x);
        // Inline function 'kotlin.math.cos' call
        var x_0 = k.t1a_1;
        var fz = -Math.cos(x_0);
        var _iterator__ex2g4s_0 = still.g();
        while (_iterator__ex2g4s_0.h()) {
          var b = _iterator__ex2g4s_0.i();
          var dx = b.n17_1 - k.r1a_1;
          var dz = b.o17_1 - k.s1a_1;
          var r = t.z17_1 + b.r17_1 + t.c18_1 + b.s17_1;
          if (dx * dx + dz * dz < r * r && covers(k.r1a_1, k.s1a_1, fx, fz, t.z17_1, t.c18_1, b.n17_1, b.o17_1, b.p17_1, b.q17_1, b.r17_1, b.s17_1))
            return false;
        }
        if (s >= l.z19_1.n1a_1)
          break $l$loop;
        var tmp0 = l.z19_1.n1a_1;
        // Inline function 'kotlin.math.min' call
        var b_0 = s + 0.12;
        s = Math.min(tmp0, b_0);
      }
    }
    return true;
  };
  protoOf(Traffic).x17 = function (options, still, moving, clock) {
    if (options.p())
      return null;
    var key = 7;
    var _iterator__ex2g4s = still.g();
    while (_iterator__ex2g4s.h()) {
      var b = _iterator__ex2g4s.i();
      key = ((imul(key, 31) + imul(numberToInt(b.n17_1 * 100), 7) | 0) + imul(numberToInt(b.o17_1 * 100), 13) | 0) + numberToInt(b.r17_1 * 100) | 0;
    }
    // Inline function 'kotlin.collections.sortedBy' call
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp = Traffic$plan$lambda;
    var tmp$ret$1 = new sam$kotlin_Comparator$0_3(tmp);
    var list = sortedWith(options, tmp$ret$1);
    if (moving.p()) {
      var tmp$ret$2;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s_0 = list.g();
        while (_iterator__ex2g4s_0.h()) {
          var element = _iterator__ex2g4s_0.i();
          if (clean(this, element, still, key)) {
            tmp$ret$2 = element;
            break $l$block;
          }
        }
        tmp$ret$2 = null;
      }
      var tmp0_elvis_lhs = tmp$ret$2;
      var tmp_0;
      if (tmp0_elvis_lhs == null) {
        // Inline function 'kotlin.also' call
        var this_0 = list.o(0);
        this.t17_1 = this.t17_1 + 1 | 0;
        tmp_0 = this_0;
      } else {
        tmp_0 = tmp0_elvis_lhs;
      }
      var t = tmp_0;
      t.b18_1 = clock;
      return t;
    }
    // Inline function 'kotlin.collections.maxOf' call
    var iterator = moving.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var it = iterator.i();
    var maxValue = it.b18_1 + it.e18_1;
    while (iterator.h()) {
      var it_0 = iterator.i();
      var v = it_0.b18_1 + it_0.e18_1;
      // Inline function 'kotlin.comparisons.maxOf' call
      var a = maxValue;
      maxValue = Math.max(a, v);
    }
    // Inline function 'kotlin.math.max' call
    var a_0 = maxValue - clock;
    var tmp$ret$10 = Math.max(a_0, 0.0);
    var far = numberToInt(tmp$ret$10 / 0.016666668) + 2 | 0;
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(moving, 10));
    var _iterator__ex2g4s_1 = moving.g();
    while (_iterator__ex2g4s_1.h()) {
      var item = _iterator__ex2g4s_1.i();
      var tmp$ret$13 = sample(this, item, clock, far);
      destination.f(tmp$ret$13);
    }
    var others = destination;
    var best = null;
    var wait = 0;
    var score = 99.0;
    var seen = 0;
    var _iterator__ex2g4s_2 = list.g();
    $l$loop_0: while (_iterator__ex2g4s_2.h()) {
      var o = _iterator__ex2g4s_2.i();
      if (o.e18_1 >= score || seen === 10)
        break $l$loop_0;
      if (!clean(this, o, still, key))
        continue $l$loop_0;
      seen = seen + 1 | 0;
      o.b18_1 = clock;
      var me = sample(this, o, clock, numberToInt(o.e18_1 / 0.016666668) + 2 | 0);
      var inductionVariable = 0;
      if (inductionVariable <= 24)
        $l$loop_2: do {
          var w = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var cost = o.e18_1 + imul(w, 3) * 0.016666668 * 1.25;
          if (cost >= score)
            break $l$loop_2;
          var tmp_1 = imul(w, 3);
          // Inline function 'kotlin.math.max' call
          var b_0 = me.x1a_1.length + imul(w, 3) | 0;
          var tmp$ret$14 = Math.max(far, b_0);
          if (free(this, me, tmp_1, others, tmp$ret$14)) {
            best = o;
            wait = w;
            score = cost;
            break $l$loop_2;
          }
        }
         while (inductionVariable <= 24);
    }
    var tmp1_safe_receiver = best;
    var tmp_2;
    if (tmp1_safe_receiver == null) {
      tmp_2 = null;
    } else {
      // Inline function 'kotlin.also' call
      tmp1_safe_receiver.b18_1 = clock + imul(wait, 3) * 0.016666668;
      tmp_2 = tmp1_safe_receiver;
    }
    return tmp_2;
  };
  protoOf(Traffic).u17 = function (b, moving, clock) {
    var _iterator__ex2g4s = moving.g();
    while (_iterator__ex2g4s.h()) {
      var t = _iterator__ex2g4s.i();
      // Inline function 'kotlin.math.max' call
      var b_0 = numberToInt((t.b18_1 + t.e18_1 - clock) / 0.016666668) + 2 | 0;
      var n = Math.max(1, b_0);
      var inductionVariable = 0;
      if (inductionVariable < n)
        do {
          var k = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          t.f19(clock + k * 0.016666668);
          var tmp = t.h18_1;
          var tmp_0 = t.i18_1;
          // Inline function 'kotlin.math.sin' call
          var x = t.j18_1;
          var tmp_1 = Math.sin(x);
          // Inline function 'kotlin.math.cos' call
          var x_0 = t.j18_1;
          var tmp$ret$2 = Math.cos(x_0);
          if (covers(tmp, tmp_0, tmp_1, -tmp$ret$2, t.z17_1 + 0.07 + t.k18_1 * 0.016666668 / 2, t.c18_1 + 0.04, b.n17_1, b.o17_1, b.p17_1, b.q17_1, b.r17_1, b.s17_1))
            return false;
        }
         while (inductionVariable < n);
    }
    return true;
  };
  function Body(x, z, fx, fz, half, side) {
    side = side === VOID ? 0.7095 : side;
    this.n17_1 = x;
    this.o17_1 = z;
    this.p17_1 = fx;
    this.q17_1 = fz;
    this.r17_1 = half;
    this.s17_1 = side;
  }
  function seek($this, t) {
    if ($this.f1a_1[$this.h1a_1 - 1 | 0] > t)
      $this.h1a_1 = 1;
    while ($this.h1a_1 < ($this.c1a_1 - 1 | 0) && $this.f1a_1[$this.h1a_1] < t) {
      $this.h1a_1 = $this.h1a_1 + 1 | 0;
    }
  }
  function Companion_26() {
    this.i1b_1 = 86.0;
    this.j1b_1 = 88.0;
    this.k1b_1 = 210.0;
  }
  var Companion_instance_26;
  function Companion_getInstance_26() {
    return Companion_instance_26;
  }
  function Leg(track, v0, top, v1, back) {
    back = back === VOID ? false : back;
    this.z19_1 = track;
    this.a1a_1 = v1;
    this.b1a_1 = back;
    var tmp = this;
    // Inline function 'kotlin.math.max' call
    var b = numberToInt(this.z19_1.n1a_1 / 0.3) + 2 | 0;
    tmp.c1a_1 = Math.max(3, b);
    this.d1a_1 = this.z19_1.n1a_1 / (this.c1a_1 - 1 | 0);
    var tmp_0 = this;
    var tmp_1 = 0;
    var tmp_2 = this.c1a_1;
    var tmp_3 = new Float32Array(tmp_2);
    while (tmp_1 < tmp_2) {
      tmp_3[tmp_1] = top;
      tmp_1 = tmp_1 + 1 | 0;
    }
    tmp_0.e1a_1 = tmp_3;
    this.f1a_1 = new Float32Array(this.c1a_1);
    var x = new Float32Array(this.c1a_1);
    var z = new Float32Array(this.c1a_1);
    var inductionVariable = 0;
    var last = this.c1a_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.z19_1.l1b(i * this.d1a_1);
        x[i] = this.z19_1.p1a_1;
        z[i] = this.z19_1.q1a_1;
      }
       while (inductionVariable < last);
    var inductionVariable_0 = 1;
    var last_0 = this.c1a_1 - 1 | 0;
    if (inductionVariable_0 < last_0)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var ax = x[i_0] - x[i_0 - 1 | 0];
        var az = z[i_0] - z[i_0 - 1 | 0];
        var bx = x[i_0 + 1 | 0] - x[i_0];
        var bz = z[i_0 + 1 | 0] - z[i_0];
        // Inline function 'kotlin.math.abs' call
        var x_0 = ax * bz - az * bx;
        var turn = Math.abs(x_0) / (this.d1a_1 * this.d1a_1) / this.d1a_1;
        if (turn > 0.02) {
          // Inline function 'kotlin.math.sqrt' call
          var x_1 = 210.0 / turn;
          // Inline function 'kotlin.math.min' call
          var b_0 = Math.sqrt(x_1);
          var tmp$ret$4 = Math.min(top, b_0);
          this.e1a_1[i_0] = tmp$ret$4;
        }
      }
       while (inductionVariable_0 < last_0);
    // Inline function 'kotlin.math.min' call
    var a = this.e1a_1[0];
    var tmp$ret$5 = Math.min(a, v0);
    this.e1a_1[0] = tmp$ret$5;
    var tmp_4 = this.c1a_1 - 1 | 0;
    var tmp0 = this.e1a_1[this.c1a_1 - 1 | 0];
    // Inline function 'kotlin.math.min' call
    var b_1 = this.a1a_1;
    var tmp$ret$6 = Math.min(tmp0, b_1);
    this.e1a_1[tmp_4] = tmp$ret$6;
    var inductionVariable_1 = 1;
    var last_1 = this.c1a_1;
    if (inductionVariable_1 < last_1)
      do {
        var i_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var tmp0_0 = this.e1a_1[i_1];
        // Inline function 'kotlin.math.sqrt' call
        var x_2 = this.e1a_1[i_1 - 1 | 0] * this.e1a_1[i_1 - 1 | 0] + 2 * 86.0 * this.d1a_1;
        // Inline function 'kotlin.math.min' call
        var b_2 = Math.sqrt(x_2);
        var tmp$ret$8 = Math.min(tmp0_0, b_2);
        this.e1a_1[i_1] = tmp$ret$8;
      }
       while (inductionVariable_1 < last_1);
    var inductionVariable_2 = this.c1a_1 - 2 | 0;
    if (0 <= inductionVariable_2)
      do {
        var i_2 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + -1 | 0;
        var tmp0_1 = this.e1a_1[i_2];
        // Inline function 'kotlin.math.sqrt' call
        var x_3 = this.e1a_1[i_2 + 1 | 0] * this.e1a_1[i_2 + 1 | 0] + 2 * 88.0 * this.d1a_1;
        // Inline function 'kotlin.math.min' call
        var b_3 = Math.sqrt(x_3);
        var tmp$ret$10 = Math.min(tmp0_1, b_3);
        this.e1a_1[i_2] = tmp$ret$10;
      }
       while (0 <= inductionVariable_2);
    var inductionVariable_3 = 1;
    var last_2 = this.c1a_1;
    if (inductionVariable_3 < last_2)
      do {
        var i_3 = inductionVariable_3;
        inductionVariable_3 = inductionVariable_3 + 1 | 0;
        var tmp_5 = this.f1a_1[i_3 - 1 | 0];
        var tmp_6 = 2 * this.d1a_1;
        // Inline function 'kotlin.math.max' call
        var a_0 = this.e1a_1[i_3] + this.e1a_1[i_3 - 1 | 0];
        var tmp$ret$11 = Math.max(a_0, 0.4);
        this.f1a_1[i_3] = tmp_5 + tmp_6 / tmp$ret$11;
      }
       while (inductionVariable_3 < last_2);
    this.g1a_1 = this.f1a_1[this.c1a_1 - 1 | 0];
    this.h1a_1 = 1;
  }
  protoOf(Leg).i1a = function (t) {
    if (t >= this.g1a_1)
      return this.z19_1.n1a_1;
    if (t <= 0.0)
      return 0.0;
    seek(this, t);
    var u = t - this.f1a_1[this.h1a_1 - 1 | 0];
    var d = this.f1a_1[this.h1a_1] - this.f1a_1[this.h1a_1 - 1 | 0];
    return (this.h1a_1 - 1 | 0) * this.d1a_1 + this.e1a_1[this.h1a_1 - 1 | 0] * u + (this.e1a_1[this.h1a_1] - this.e1a_1[this.h1a_1 - 1 | 0]) / d * u * u / 2;
  };
  protoOf(Leg).v1a = function (t) {
    if (t >= this.g1a_1)
      return this.a1a_1;
    // Inline function 'kotlin.math.max' call
    var tmp$ret$0 = Math.max(t, 0.0);
    seek(this, tmp$ret$0);
    return this.e1a_1[this.h1a_1 - 1 | 0] + (this.e1a_1[this.h1a_1] - this.e1a_1[this.h1a_1 - 1 | 0]) * coerceIn_0((t - this.f1a_1[this.h1a_1 - 1 | 0]) / (this.f1a_1[this.h1a_1] - this.f1a_1[this.h1a_1 - 1 | 0]), 0.0, 1.0);
  };
  var static_init_called_10;
  function static_init_10() {
    if (static_init_called_10)
      return Unit_instance;
    static_init_called_10 = true;
    Cue_START_instance = new Cue('START', 0);
    Cue_BUMP_instance = new Cue('BUMP', 1);
    Cue_DOCK_instance = new Cue('DOCK', 2);
    Cue_POUR_instance = new Cue('POUR', 3);
    Cue_FULL_instance = new Cue('FULL', 4);
    Cue_LEAVE_instance = new Cue('LEAVE', 5);
    Cue_NO_SPOT_instance = new Cue('NO_SPOT', 6);
    Cue_THAW_instance = new Cue('THAW', 7);
    Cue_ICE_STEP_instance = new Cue('ICE_STEP', 8);
    Cue_REVEAL_instance = new Cue('REVEAL', 9);
    Cue_ROLL_OUT_instance = new Cue('ROLL_OUT', 10);
    Cue_LIFT_instance = new Cue('LIFT', 11);
    Cue_DROP_instance = new Cue('DROP', 12);
    Cue_CALL_instance = new Cue('CALL', 13);
    Cue_SHUFFLE_instance = new Cue('SHUFFLE', 14);
    Cue_UNLOCK_instance = new Cue('UNLOCK', 15);
    Cue_WIN_instance = new Cue('WIN', 16);
    Cue_STUCK_instance = new Cue('STUCK', 17);
    Cue_PUFF_instance = new Cue('PUFF', 18);
    Cue_TAP_instance = new Cue('TAP', 19);
    Cue_LIFT_OFF_instance = new Cue('LIFT_OFF', 20);
    Cue_BAND_instance = new Cue('BAND', 21);
    Cue_CARTED_instance = new Cue('CARTED', 22);
  }
  var Cue_START_instance;
  var Cue_BUMP_instance;
  var Cue_DOCK_instance;
  var Cue_POUR_instance;
  var Cue_FULL_instance;
  var Cue_LEAVE_instance;
  var Cue_NO_SPOT_instance;
  var Cue_THAW_instance;
  var Cue_ICE_STEP_instance;
  var Cue_REVEAL_instance;
  var Cue_ROLL_OUT_instance;
  var Cue_LIFT_instance;
  var Cue_DROP_instance;
  var Cue_CALL_instance;
  var Cue_SHUFFLE_instance;
  var Cue_UNLOCK_instance;
  var Cue_WIN_instance;
  var Cue_STUCK_instance;
  var Cue_PUFF_instance;
  var Cue_TAP_instance;
  var Cue_LIFT_OFF_instance;
  var Cue_BAND_instance;
  var Cue_CARTED_instance;
  function Cue(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Play() {
  }
  function Cues() {
    var tmp = this;
    var tmp_0 = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = Array(96);
    while (tmp_0 < 96) {
      tmp_1[tmp_0] = Cue_TAP_getInstance();
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.rk_1 = tmp_1;
    this.sk_1 = new Float32Array(96);
    this.tk_1 = new Float32Array(96);
    this.uk_1 = new Float32Array(96);
    this.vk_1 = new Int32Array(96);
    this.wk_1 = new Float32Array(96);
    this.xk_1 = 0;
  }
  protoOf(Cues).q15 = function (k, x, y, z, color, value) {
    if (this.xk_1 < 96) {
      this.rk_1[this.xk_1] = k;
      this.sk_1[this.xk_1] = x;
      this.tk_1[this.xk_1] = y;
      this.uk_1[this.xk_1] = z;
      this.vk_1[this.xk_1] = color;
      this.wk_1[this.xk_1] = value;
      this.xk_1 = this.xk_1 + 1 | 0;
    }
  };
  protoOf(Cues).l15 = function (k, x, y, z, color, value, $super) {
    x = x === VOID ? 0.0 : x;
    y = y === VOID ? 0.0 : y;
    z = z === VOID ? 0.0 : z;
    color = color === VOID ? 0 : color;
    value = value === VOID ? 0.0 : value;
    var tmp;
    if ($super === VOID) {
      this.q15(k, x, y, z, color, value);
      tmp = Unit_instance;
    } else {
      tmp = $super.q15.call(this, k, x, y, z, color, value);
    }
    return tmp;
  };
  function Companion_27() {
    this.m1b_1 = 0.93;
  }
  var Companion_instance_27;
  function Companion_getInstance_27() {
    return Companion_instance_27;
  }
  function Car(id, size, color) {
    this.tz_1 = id;
    this.uz_1 = size;
    this.vz_1 = color;
    this.wz_1 = 0.0;
    this.xz_1 = 0.0;
    this.yz_1 = 0.0;
    this.zz_1 = 0.0;
    this.a10_1 = 0.0;
    this.b10_1 = 0.0;
    this.c10_1 = 1.0;
    this.d10_1 = 0.0;
    this.e10_1 = 0.0;
    this.f10_1 = 0.0;
    this.g10_1 = 0.0;
    this.h10_1 = 0.0;
    this.i10_1 = 0.0;
    this.j10_1 = 0.0;
    this.k10_1 = 0.0;
    this.l10_1 = 0.0;
    this.m10_1 = 0.0;
    this.n10_1 = 0.0;
    this.o10_1 = 0.0;
    this.p10_1 = 0.0;
    this.q10_1 = false;
    this.r10_1 = 0.0;
    this.s10_1 = 0.0;
    this.t10_1 = 0.0;
    this.u10_1 = true;
    this.v10_1 = false;
    this.w10_1 = 0;
    this.x10_1 = 0.0;
    this.y10_1 = 0.0;
    this.z10_1 = true;
    this.a11_1 = false;
    this.b11_1 = false;
    this.c11_1 = -1;
    this.d11_1 = 0;
  }
  protoOf(Car).k15 = function (v) {
    this.g10_1 = this.g10_1 + v;
  };
  protoOf(Car).v17 = function (v) {
    this.i10_1 = this.i10_1 + v;
  };
  protoOf(Car).w17 = function (dx, dz, power) {
    // Inline function 'kotlin.math.sin' call
    var x = this.zz_1;
    var tmp = dx * Math.sin(x);
    // Inline function 'kotlin.math.cos' call
    var x_0 = this.zz_1;
    var along = tmp - dz * Math.cos(x_0);
    // Inline function 'kotlin.math.cos' call
    var x_1 = this.zz_1;
    var tmp_0 = dx * Math.cos(x_1);
    // Inline function 'kotlin.math.sin' call
    var x_2 = this.zz_1;
    var across = tmp_0 + dz * Math.sin(x_2);
    this.l10_1 = this.l10_1 - along * power;
    this.m10_1 = this.m10_1 + across * power * 1.2;
    var tmp_1 = this;
    var tmp_2 = this.i10_1;
    // Inline function 'kotlin.math.abs' call
    tmp_1.i10_1 = tmp_2 - Math.abs(along) * power * 1.6;
  };
  protoOf(Car).n15 = function (dt) {
    if (dt <= 0.0)
      return Unit_instance;
    var dx = this.wz_1 - this.n10_1;
    var dz = this.yz_1 - this.o10_1;
    var turn = wrap(this.zz_1 - this.p10_1);
    var ground = this.xz_1 < 0.3 && this.q10_1 && dx * dx + dz * dz < 1.7;
    if (ground) {
      // Inline function 'kotlin.math.sin' call
      var x = this.zz_1;
      var tmp = dx * Math.sin(x);
      // Inline function 'kotlin.math.cos' call
      var x_0 = this.zz_1;
      var v = (tmp - dz * Math.cos(x_0)) / dt;
      // Inline function 'kotlin.math.min' call
      var b = dt * 45.0;
      var e = Math.min(1.0, b);
      this.s10_1 = this.s10_1 + ((v - this.r10_1) / dt - this.s10_1) * e;
      this.t10_1 = this.t10_1 + (v * turn / dt - this.t10_1) * e;
      this.r10_1 = v;
    } else {
      this.r10_1 = 0.0;
      this.s10_1 = 0.0;
      this.t10_1 = 0.0;
    }
    this.n10_1 = this.wz_1;
    this.o10_1 = this.yz_1;
    this.p10_1 = this.zz_1;
    this.q10_1 = true;
    this.g10_1 = this.g10_1 + (-this.f10_1 * 300.0 - this.g10_1 * 13.0) * dt;
    this.f10_1 = this.f10_1 + this.g10_1 * dt;
    this.i10_1 = this.i10_1 + ((coerceIn_0(this.s10_1 * 6.0E-4, -0.045, 0.04) - this.h10_1) * 520.0 - this.i10_1 * 19.0) * dt;
    this.h10_1 = coerceIn_0(this.h10_1 + this.i10_1 * dt, -0.2, 0.06);
    if (ground) {
      var long = 2.6 / this.uz_1.h11_1;
      this.l10_1 = this.l10_1 + ((coerceIn_0(-this.s10_1 * 0.0012, -0.085, 0.085) * long - this.a10_1) * 420.0 - this.l10_1 * 15.0) * dt;
      this.a10_1 = this.a10_1 + this.l10_1 * dt;
      this.m10_1 = this.m10_1 + ((coerceIn_0(this.t10_1 * 6.0E-4, -0.09, 0.09) - this.b10_1) * 420.0 - this.m10_1 * 15.0) * dt;
      this.b10_1 = this.b10_1 + this.m10_1 * dt;
    } else {
      this.l10_1 = 0.0;
      this.m10_1 = 0.0;
    }
    var tmp_0 = this;
    var tmp_1 = this.d10_1;
    var tmp_2 = this.e10_1 - this.d10_1;
    // Inline function 'kotlin.math.min' call
    var b_0 = dt * 14.0;
    tmp_0.d10_1 = tmp_1 + tmp_2 * Math.min(1.0, b_0);
    if (this.j10_1 > 0.0) {
      var tmp_3 = this;
      // Inline function 'kotlin.math.max' call
      var b_1 = this.j10_1 - dt * 4.0;
      tmp_3.j10_1 = Math.max(0.0, b_1);
    }
    if (this.k10_1 > 0.0) {
      var tmp_4 = this;
      // Inline function 'kotlin.math.max' call
      var b_2 = this.k10_1 - dt;
      tmp_4.k10_1 = Math.max(0.0, b_2);
    }
  };
  function smooth(t) {
    var u = coerceIn_0(t, 0.0, 1.0);
    return u * u * (3 - 2 * u);
  }
  function wrap(a) {
    var x = a;
    while (x > 3.141592653589793)
      x = x - 2 * 3.141592653589793;
    while (x < -3.141592653589793)
      x = x + 2 * 3.141592653589793;
    return x;
  }
  function line($this, x, z) {
    var x0 = $this.j1a_1[$this.m1a_1 - 1 | 0];
    var z0 = $this.k1a_1[$this.m1a_1 - 1 | 0];
    var tmp0 = x - x0;
    // Inline function 'kotlin.math.hypot' call
    var y = z - z0;
    var d = hypot(tmp0, y);
    var k = numberToInt(d / 0.5);
    var inductionVariable = 1;
    if (inductionVariable <= k)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        add_2($this, x0 + (x - x0) * i / (k + 1 | 0), z0 + (z - z0) * i / (k + 1 | 0));
      }
       while (!(i === k));
    add_2($this, x, z);
  }
  function add_2($this, x, z) {
    if ($this.m1a_1 > 0) {
      var tmp0 = x - $this.j1a_1[$this.m1a_1 - 1 | 0];
      // Inline function 'kotlin.math.hypot' call
      var y = z - $this.k1a_1[$this.m1a_1 - 1 | 0];
      var d = hypot(tmp0, y);
      if (d < 1.0E-4 || $this.m1a_1 === 420)
        return Unit_instance;
      $this.l1a_1[$this.m1a_1] = $this.l1a_1[$this.m1a_1 - 1 | 0] + d;
    }
    $this.j1a_1[$this.m1a_1] = x;
    $this.k1a_1[$this.m1a_1] = z;
    $this.m1a_1 = $this.m1a_1 + 1 | 0;
  }
  function at($this, s) {
    if (s <= 0.0) {
      var d = $this.l1a_1[1];
      $this.p1a_1 = $this.j1a_1[0] + ($this.j1a_1[1] - $this.j1a_1[0]) / d * s;
      $this.q1a_1 = $this.k1a_1[0] + ($this.k1a_1[1] - $this.k1a_1[0]) / d * s;
      return Unit_instance;
    }
    if (s >= $this.n1a_1) {
      var d_0 = $this.l1a_1[$this.m1a_1 - 1 | 0] - $this.l1a_1[$this.m1a_1 - 2 | 0];
      $this.p1a_1 = $this.j1a_1[$this.m1a_1 - 1 | 0] + ($this.j1a_1[$this.m1a_1 - 1 | 0] - $this.j1a_1[$this.m1a_1 - 2 | 0]) / d_0 * (s - $this.n1a_1);
      $this.q1a_1 = $this.k1a_1[$this.m1a_1 - 1 | 0] + ($this.k1a_1[$this.m1a_1 - 1 | 0] - $this.k1a_1[$this.m1a_1 - 2 | 0]) / d_0 * (s - $this.n1a_1);
      return Unit_instance;
    }
    if ($this.o1a_1 >= $this.m1a_1 || $this.l1a_1[$this.o1a_1 - 1 | 0] > s)
      $this.o1a_1 = 1;
    while ($this.l1a_1[$this.o1a_1] < s) {
      $this.o1a_1 = $this.o1a_1 + 1 | 0;
    }
    var t = (s - $this.l1a_1[$this.o1a_1 - 1 | 0]) / ($this.l1a_1[$this.o1a_1] - $this.l1a_1[$this.o1a_1 - 1 | 0]);
    $this.p1a_1 = $this.j1a_1[$this.o1a_1 - 1 | 0] + ($this.j1a_1[$this.o1a_1] - $this.j1a_1[$this.o1a_1 - 1 | 0]) * t;
    $this.q1a_1 = $this.k1a_1[$this.o1a_1 - 1 | 0] + ($this.k1a_1[$this.o1a_1] - $this.k1a_1[$this.o1a_1 - 1 | 0]) * t;
  }
  function Companion_28() {
    this.n1b_1 = 420;
  }
  var Companion_instance_28;
  function Companion_getInstance_28() {
    return Companion_instance_28;
  }
  function Track(points, radius, last) {
    last = last === VOID ? radius : last;
    this.j1a_1 = new Float32Array(420);
    this.k1a_1 = new Float32Array(420);
    this.l1a_1 = new Float32Array(420);
    this.m1a_1 = 0;
    var m = points.length / 2 | 0;
    add_2(this, points[0], points[1]);
    var inductionVariable = 1;
    var last_0 = m - 1 | 0;
    if (inductionVariable < last_0)
      $l$loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var ax = points[imul(2, i) - 2 | 0];
        var az = points[imul(2, i) - 1 | 0];
        var bx = points[imul(2, i)];
        var bz = points[imul(2, i) + 1 | 0];
        var cx = points[imul(2, i) + 2 | 0];
        var cz = points[imul(2, i) + 3 | 0];
        var tmp0 = bx - ax;
        // Inline function 'kotlin.math.hypot' call
        var y = bz - az;
        var la = hypot(tmp0, y);
        var tmp0_0 = cx - bx;
        // Inline function 'kotlin.math.hypot' call
        var y_0 = cz - bz;
        var lc = hypot(tmp0_0, y_0);
        var tmp0_1 = i === (m - 2 | 0) ? last : radius;
        var tmp0_2 = la * (i === 1 ? 0.95 : 0.5);
        // Inline function 'kotlin.math.min' call
        var b = lc * (i === (m - 2 | 0) ? 0.95 : 0.5);
        // Inline function 'kotlin.math.min' call
        var b_0 = Math.min(tmp0_2, b);
        var r = Math.min(tmp0_1, b_0);
        if (r < 0.05)
          continue $l$loop;
        var px = bx + (ax - bx) / la * r;
        var pz = bz + (az - bz) / la * r;
        var qx = bx + (cx - bx) / lc * r;
        var qz = bz + (cz - bz) / lc * r;
        line(this, px, pz);
        var inductionVariable_0 = 1;
        if (inductionVariable_0 <= 14)
          do {
            var k = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var t = k / 14.0;
            var u = 1 - t;
            add_2(this, u * u * px + 2 * u * t * bx + t * t * qx, u * u * pz + 2 * u * t * bz + t * t * qz);
          }
           while (inductionVariable_0 <= 14);
      }
       while (inductionVariable < last_0);
    line(this, points[imul(2, m) - 2 | 0], points[imul(2, m) - 1 | 0]);
    this.n1a_1 = this.l1a_1[this.m1a_1 - 1 | 0];
    this.o1a_1 = 1;
    this.p1a_1 = 0.0;
    this.q1a_1 = 0.0;
    this.r1a_1 = 0.0;
    this.s1a_1 = 0.0;
    this.t1a_1 = 0.0;
  }
  protoOf(Track).l1b = function (s) {
    return at(this, s);
  };
  protoOf(Track).u1a = function (s, base) {
    at(this, s - base / 2);
    var rx = this.p1a_1;
    var rz = this.q1a_1;
    at(this, s + base / 2);
    this.r1a_1 = (rx + this.p1a_1) / 2;
    this.s1a_1 = (rz + this.q1a_1) / 2;
    var tmp = this;
    var tmp0 = this.p1a_1 - rx;
    // Inline function 'kotlin.math.atan2' call
    var x = -(this.q1a_1 - rz);
    tmp.t1a_1 = Math.atan2(tmp0, x);
  };
  function Cue_START_getInstance() {
    static_init_10();
    return Cue_START_instance;
  }
  function Cue_BUMP_getInstance() {
    static_init_10();
    return Cue_BUMP_instance;
  }
  function Cue_DOCK_getInstance() {
    static_init_10();
    return Cue_DOCK_instance;
  }
  function Cue_POUR_getInstance() {
    static_init_10();
    return Cue_POUR_instance;
  }
  function Cue_FULL_getInstance() {
    static_init_10();
    return Cue_FULL_instance;
  }
  function Cue_LEAVE_getInstance() {
    static_init_10();
    return Cue_LEAVE_instance;
  }
  function Cue_NO_SPOT_getInstance() {
    static_init_10();
    return Cue_NO_SPOT_instance;
  }
  function Cue_THAW_getInstance() {
    static_init_10();
    return Cue_THAW_instance;
  }
  function Cue_ICE_STEP_getInstance() {
    static_init_10();
    return Cue_ICE_STEP_instance;
  }
  function Cue_REVEAL_getInstance() {
    static_init_10();
    return Cue_REVEAL_instance;
  }
  function Cue_ROLL_OUT_getInstance() {
    static_init_10();
    return Cue_ROLL_OUT_instance;
  }
  function Cue_LIFT_getInstance() {
    static_init_10();
    return Cue_LIFT_instance;
  }
  function Cue_DROP_getInstance() {
    static_init_10();
    return Cue_DROP_instance;
  }
  function Cue_CALL_getInstance() {
    static_init_10();
    return Cue_CALL_instance;
  }
  function Cue_SHUFFLE_getInstance() {
    static_init_10();
    return Cue_SHUFFLE_instance;
  }
  function Cue_UNLOCK_getInstance() {
    static_init_10();
    return Cue_UNLOCK_instance;
  }
  function Cue_WIN_getInstance() {
    static_init_10();
    return Cue_WIN_instance;
  }
  function Cue_STUCK_getInstance() {
    static_init_10();
    return Cue_STUCK_instance;
  }
  function Cue_PUFF_getInstance() {
    static_init_10();
    return Cue_PUFF_instance;
  }
  function Cue_TAP_getInstance() {
    static_init_10();
    return Cue_TAP_instance;
  }
  function Cue_LIFT_OFF_getInstance() {
    static_init_10();
    return Cue_LIFT_OFF_instance;
  }
  function Cue_BAND_getInstance() {
    static_init_10();
    return Cue_BAND_instance;
  }
  function Cue_CARTED_getInstance() {
    static_init_10();
    return Cue_CARTED_instance;
  }
  function get_window() {
    _init_properties_Main_kt__xi25uv();
    return window_0;
  }
  var window_0;
  function get_document() {
    _init_properties_Main_kt__xi25uv();
    return document_0;
  }
  var document_0;
  function get_south() {
    _init_properties_Main_kt__xi25uv();
    var tmp0 = south$delegate;
    var tmp = KProperty0;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('south', 0, tmp, _get_south_$ref_8wm2y5(), null);
    return tmp0.l1();
  }
  var south$delegate;
  function get_soft() {
    _init_properties_Main_kt__xi25uv();
    var tmp0 = soft$delegate;
    var tmp = KProperty0;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('soft', 0, tmp, _get_soft_$ref_aaybzk(), null);
    return tmp0.l1();
  }
  var soft$delegate;
  function minute() {
    _init_properties_Main_kt__xi25uv();
    var m = get_window().minute;
    if (!(m == null))
      return m;
    var d = new Date();
    var tmp = d.getHours();
    var tmp_0 = imul((!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE(), 60);
    var tmp_1 = d.getMinutes();
    return tmp_0 + ((!(tmp_1 == null) ? typeof tmp_1 === 'number' : false) ? tmp_1 : THROW_CCE()) | 0;
  }
  function today() {
    _init_properties_Main_kt__xi25uv();
    var t = get_window().day;
    if (!(t == null))
      return new Day(t[0], t[1], t[2], t.length > 3 && t[3] == true);
    var d = new Date();
    var tmp = d.getFullYear();
    var tmp_0 = (!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE();
    var tmp_1 = d.getMonth();
    var tmp_2 = ((!(tmp_1 == null) ? typeof tmp_1 === 'number' : false) ? tmp_1 : THROW_CCE()) + 1 | 0;
    var tmp_3 = d.getDate();
    return new Day(tmp_0, tmp_2, (!(tmp_3 == null) ? typeof tmp_3 === 'number' : false) ? tmp_3 : THROW_CCE(), get_south(), plain());
  }
  function plain() {
    _init_properties_Main_kt__xi25uv();
    var tmp = get_document().documentElement.lang;
    var tmp0_elvis_lhs = (!(tmp == null) ? typeof tmp === 'string' : false) ? tmp : null;
    var l = tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
    switch (l) {
      case 'ar':
      case 'ur':
        return true;
      default:
        return l === 'he';
    }
  }
  function thing() {
    _init_properties_Main_kt__xi25uv();
    return {};
  }
  function density() {
    _init_properties_Main_kt__xi25uv();
    var tmp = get_window().devicePixelRatio;
    var tmp0 = numberToDouble(isNumber(tmp) ? tmp : THROW_CCE());
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp0_elvis_lhs = get_window().sharp;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = tmp0_elvis_lhs == null ? 2.0 : tmp0_elvis_lhs;
    return Math.min(tmp0, b);
  }
  function Ease() {
    this.o1b_1 = 0;
    this.p1b_1 = 0.0;
  }
  protoOf(Ease).q1b = function (dt) {
    if (get_document().hidden == true || dt > 3) {
      this.o1b_1 = 0;
      this.p1b_1 = 0.0;
      return Unit_instance;
    }
    this.o1b_1 = this.o1b_1 + 1 | 0;
    this.p1b_1 = this.p1b_1 + dt;
    if (this.o1b_1 < 90 && this.p1b_1 < 3)
      return Unit_instance;
    var slow = this.p1b_1 / this.o1b_1;
    var d = density();
    this.o1b_1 = 0;
    this.p1b_1 = 0.0;
    var tmp;
    if (d > 1 && slow > 0.021) {
      // Inline function 'kotlin.comparisons.maxOf' call
      var b = d - 0.5;
      tmp = Math.max(1.0, b);
    } else if (d > 0.5 && slow > 0.034) {
      // Inline function 'kotlin.comparisons.maxOf' call
      var b_0 = d - 0.25;
      tmp = Math.max(0.5, b_0);
    } else {
      return Unit_instance;
    }
    var to = tmp;
    get_window().sharp = to;
    get_window().dispatchEvent(new Event('resize'));
  };
  var Ease_instance;
  function Ease_getInstance() {
    return Ease_instance;
  }
  function api(g) {
    _init_properties_Main_kt__xi25uv();
    var o = thing();
    var s = g.ea_1;
    o.home = api$lambda(g);
    o.play = api$lambda_0(g);
    o.retry = api$lambda_1(g);
    o.tool = api$lambda_2(g);
    o.dismiss = api$lambda_3(g);
    o.buy = api$lambda_4(g);
    o.buySpot = api$lambda_5(g);
    o.store = api$lambda_6(g);
    o.coins = api$lambda_7(g);
    o.give = api$lambda_8(g);
    o.spot = api$lambda_9(g);
    o.double = api$lambda_10(g);
    o.time = api$lambda_11(g);
    o.buyTime = api$lambda_12(g);
    o.clocks = api$lambda_13(g);
    o.videos = api$lambda_14(g);
    o.mend = api$lambda_15(s, g);
    o.area = api$lambda_16(g);
    o.over = api$lambda_17(g);
    o.near = api$lambda_18(g);
    o.total = api$lambda_19(g);
    o.hard = api$lambda_20(g);
    o.dress = api$lambda_21(s, g);
    o.flag = api$lambda_22(s);
    o.setFlag = api$lambda_23(s, g);
    o.read = api$lambda_24(s, g);
    o.air = api$lambda_25(s);
    o.festReady = api$lambda_26(s);
    o.takeFest = api$lambda_27(s, g);
    o.festGift = api$lambda_28;
    o.still = api$lambda_29(g);
    o.stars = api$lambda_30(s);
    o.takeGift = api$lambda_31(s, g);
    o.played = api$lambda_32(s, g);
    return o;
  }
  function Kept(box) {
    this.r1b_1 = box;
  }
  protoOf(Kept).mq = function (key) {
    // Inline function 'kotlin.js.unsafeCast' call
    return this.r1b_1.get(key);
  };
  protoOf(Kept).nq = function (key, value) {
    this.r1b_1.set(key, value);
  };
  function main() {
    _init_properties_Main_kt__xi25uv();
    var canvas = get_document().getElementById('stage');
    var gl = canvas.getContext('webgl2', get_soft() ? {alpha: false, antialias: false, depth: true} : {alpha: false, antialias: true, depth: true, powerPreference: 'high-performance'});
    if (gl == null) {
      get_document().body.classList.add('nogl');
      return Unit_instance;
    }
    get_window().PORTAL.ready.then(main$lambda(canvas, gl));
  }
  function fetch_0(name, files, turn, done) {
    turn = turn === VOID ? 0 : turn;
    _init_properties_Main_kt__xi25uv();
    var again = fetch$lambda(turn, name, files, done);
    var tmp = fetch$lambda_1(files, name, done);
    get_window().fetch(name).then(fetch$lambda_0(name)).then(tmp, fetch$lambda_2(again));
  }
  function picture_0(name, turn, done) {
    turn = turn === VOID ? 0 : turn;
    _init_properties_Main_kt__xi25uv();
    var p = new Image();
    p.onload = picture$lambda(done, p);
    p.onerror = picture$lambda_0(turn, name, done);
    p.src = name;
  }
  function meshes(fleet) {
    _init_properties_Main_kt__xi25uv();
    // Inline function 'kotlin.collections.map' call
    var this_0 = parts(get_FLEETS().o(fleet));
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$2 = 'mesh/' + item + '.bin';
      destination.f(tmp$ret$2);
    }
    return destination;
  }
  function load_0(canvas, gl) {
    _init_properties_Main_kt__xi25uv();
    var files = HashMap_init_$Create$();
    var pictures = HashMap_init_$Create$();
    var kept = new Save(new Kept(get_window().PORTAL.box));
    var first = kept.mm();
    var now = Daylight_getInstance().gs(today(), minute(), kept.nm(), kept.pm());
    var beach = Daylight_getInstance().vs(now.wr_1, now.xr_1);
    var tmp0_elvis_lhs = get_window().KIT;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.emptyArray' call
      tmp = [];
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var kit = tmp;
    var tmp_0;
    var tmp_1 = get_window().innerWidth;
    var tmp_2 = numberToDouble(isNumber(tmp_1) ? tmp_1 : THROW_CCE());
    var tmp_3 = get_window().innerHeight;
    if (tmp_2 >= numberToDouble(isNumber(tmp_3) ? tmp_3 : THROW_CCE()) * 1.25) {
      tmp_0 = 'art/home_wide_';
    } else {
      tmp_0 = 'art/home_';
    }
    var shore = tmp_0;
    // Inline function 'kotlin.collections.map' call
    var this_0 = get_BASICS();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$3 = 'mesh/' + item + '.bin';
      destination.f(tmp$ret$3);
    }
    var tmp_4 = plus(destination, meshes(first));
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = get_entries();
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = tmp0.g();
    while (_iterator__ex2g4s_0.h()) {
      var element = _iterator__ex2g4s_0.i();
      if (element.wb_1) {
        destination_0.f(element);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_0, 10));
    var _iterator__ex2g4s_1 = destination_0.g();
    while (_iterator__ex2g4s_1.h()) {
      var item_0 = _iterator__ex2g4s_1.i();
      var tmp$ret$9 = item_0.vb_1 + '.bin';
      destination_1.f(tmp$ret$9);
    }
    var names = plus(tmp_4, destination_1);
    var art = plus_0(plus(listOf_0(['glyphs.png', 'skin/' + get_FLEETS().o(first) + '.webp', shore + now.wr_1 + '.webp']), beach), kit);
    var waiting = {_v: names.j() + art.j() | 0};
    var all = waiting._v;
    var _iterator__ex2g4s_2 = art.g();
    while (_iterator__ex2g4s_2.h()) {
      var n = _iterator__ex2g4s_2.i();
      picture_0(n, VOID, load$lambda(pictures, n, waiting, all, canvas, gl, files, first, shore));
    }
    var _iterator__ex2g4s_3 = names.g();
    while (_iterator__ex2g4s_3.h()) {
      var n_0 = _iterator__ex2g4s_3.i();
      fetch_0(n_0, files, VOID, load$lambda_0(waiting, all, canvas, gl, files, pictures, first, shore));
    }
  }
  function run_0(canvas, gl, files, pictures) {
    _init_properties_Main_kt__xi25uv();
    var game = {_v: null};
    var asked = HashSet_init_$Create$();
    var host = new run$host$1(game, asked, pictures);
    var tmp = new Kept(get_window().PORTAL.box);
    var tmp_0 = run$lambda(files);
    game._v = new Game(tmp, tmp_0, run$lambda_0(files), new WebGpu(gl, pictures.o1('glyphs.png'), pictures), host);
    var tmp_1;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_1 = game._v;
    }
    var tmp_2 = tmp_1.fa_1;
    tmp_2.ke_1 = run$lambda_1(files);
    var tmp_3;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_3 = game._v;
    }
    var tmp_4 = tmp_3.fa_1;
    tmp_4.oe_1 = minute$ref();
    var tmp_5;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_5 = game._v;
    }
    var tmp_6 = tmp_5.fa_1;
    tmp_6.qe_1 = today$ref();
    var tmp_7;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_7 = game._v;
    }
    tmp_7.fa_1.m13();
    var tmp_8;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_8 = game._v;
    }
    tmp_8.fa_1.ge_1 = false;
    if (get_soft()) {
      var tmp_9;
      if (game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_9 = game._v;
      }
      tmp_9.fa_1.og_1 = 512;
      get_window().sharp = 0.5;
    }
    var tmp_10;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_10 = game._v;
    }
    tmp_10.fa_1.s13();
    var tmp_11;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_11 = game._v;
    }
    var tmp_12 = tmp_11.fa_1;
    tmp_12.kh_1 = run$lambda_2;
    var tmp_13;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_13 = game._v;
    }
    get_window().bdj = api(tmp_13);
    get_window().shot = run$lambda_3(canvas, game);
    get_window().angle = run$lambda_4(game);
    get_window().lens = run$lambda_5(canvas, game);
    get_window().putMesh = run$lambda_6(files);
    run$fit(canvas, game);
    get_window().addEventListener('resize', run$lambda_7(canvas, game));
    var kept = {_v: null};
    canvas.addEventListener('pointerdown', run$lambda_8(kept));
    canvas.addEventListener('pointerup', run$lambda_9(kept, game, canvas));
    canvas.onpointerdown = run$lambda_10(game, canvas);
    canvas.onpointermove = run$lambda_11(game, canvas);
    canvas.onpointerup = run$lambda_12(game, canvas);
    canvas.onpointercancel = run$lambda_13(game);
    canvas.addEventListener('pointerdown', run$lambda_14);
    var q = get_window().PORTAL.query;
    // Inline function 'kotlin.js.unsafeCast' call
    var m = q.get('mode');
    if (!(m == null)) {
      var tmp_14;
      if (game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_14 = game._v;
      }
      var tmp_15 = tmp_14;
      // Inline function 'kotlin.text.uppercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$1 = m.toUpperCase();
      var tmp_16 = valueOf_0(tmp$ret$1);
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp0_safe_receiver = q.get('level');
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : toInt(tmp0_safe_receiver);
      var tmp_17 = tmp1_elvis_lhs == null ? 1 : tmp1_elvis_lhs;
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp2_elvis_lhs = q.get('acts');
      tmp_15.fn(tmp_16, tmp_17, tmp2_elvis_lhs == null ? '' : tmp2_elvis_lhs);
    } else if (get_window().ui != null)
      get_window().ui.start();
    else {
      var tmp_18;
      if (game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_18 = game._v;
      }
      tmp_18.an();
    }
    var tmp_19;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_19 = game._v;
    }
    var tmp_20 = tmp_19;
    // Inline function 'kotlin.js.unsafeCast' call
    tmp_20.ab_1 = !(q.get('auto') == null);
    var tmp_21;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_21 = game._v;
    }
    get_window().game = tmp_21;
    get_window().step = run$lambda_15(game);
    var last = {_v: 0.0};
    var steady = new Steady();
    var before = {_v: 0.0};
    var gap = {_v: 1 / 60.0};
    var gaps = new Float64Array(4);
    var turn = {_v: 0};
    var began = {_v: 0.0};
    get_window().play = run$lambda_16(game);
    get_window().auto = run$lambda_17(game);
    get_window().brisk = run$lambda_18(game);
    get_window().style = run$lambda_19(game);
    get_window().requestAnimationFrame(run$loop$ref(last, before, gaps, turn, gap, steady, began, game));
  }
  function south$delegate$lambda() {
    _init_properties_Main_kt__xi25uv();
    var d = function () {
      var y = (new Date()).getFullYear(), z = '';
      try {
        z = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      } catch (e) {
      }
      return [z, -(new Date(y, 0, 1)).getTimezoneOffset(), -(new Date(y, 6, 1)).getTimezoneOffset()];
    }();
    var tmp = Almanac_getInstance();
    var tmp_0 = d[0];
    var tmp_1 = (!(tmp_0 == null) ? typeof tmp_0 === 'string' : false) ? tmp_0 : THROW_CCE();
    var tmp_2 = d[1];
    var tmp_3 = (!(tmp_2 == null) ? typeof tmp_2 === 'number' : false) ? tmp_2 : THROW_CCE();
    var tmp_4 = d[2];
    return tmp.vr(tmp_1, tmp_3, (!(tmp_4 == null) ? typeof tmp_4 === 'number' : false) ? tmp_4 : THROW_CCE());
  }
  function _get_south_$ref_8wm2y5() {
    return constructCallableReference(function () {
      return get_south();
    }, 0, 0, 3);
  }
  function soft$delegate$lambda() {
    _init_properties_Main_kt__xi25uv();
    // Inline function 'kotlin.js.unsafeCast' call
    return function () {
      try {
        var g = document.createElement('canvas').getContext('webgl2'), x = g.getExtension('WEBGL_debug_renderer_info'), n = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER));
        var l = g.getExtension('WEBGL_lose_context');
        if (l)
          l.loseContext();
        return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(n);
      } catch (e) {
        return false;
      }
    }();
  }
  function _get_soft_$ref_aaybzk() {
    return constructCallableReference(function () {
      return get_soft();
    }, 0, 0, 4);
  }
  function api$m(x) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = x.toUpperCase();
    return valueOf_0(tmp$ret$0);
  }
  function api$gift(x) {
    var tmp;
    if (x == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var t = thing();
      t.coins = x.jq_1;
      var tmp0_safe_receiver = x.kq_1;
      t.tool = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.r1_1;
      t.count = x.lq_1;
      tmp = t;
    }
    return tmp;
  }
  function api$day(d) {
    var tmp;
    if (d == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var t = thing();
      t.days = d.hr_1;
      t.used = d.ir_1;
      t.ticket = d.jr_1;
      t.prize = api$gift(d.kr_1);
      tmp = t;
    }
    return tmp;
  }
  function api$lambda($g) {
    return function (x) {
      var tmp;
      if (x == null) {
        $g.an();
        tmp = Unit_instance;
      } else {
        $g.oh(api$m(x));
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function api$lambda_0($g) {
    return function (x, n) {
      var v = $g.ni();
      var tmp;
      var tmp_0;
      if (equals(v == null ? null : v.q9_1, api$m(x))) {
        tmp_0 = v.r9_1 === n;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = $g.cn();
      } else {
        $g.fn(api$m(x), n);
        tmp = Unit_instance;
      }
      return tmp;
    };
  }
  function api$lambda_1($g) {
    return function () {
      $g.gn();
      return Unit_instance;
    };
  }
  function api$lambda_2($g) {
    return function (t) {
      $g.vn(valueOf(t));
      return Unit_instance;
    };
  }
  function api$lambda_3($g) {
    return function () {
      $g.un();
      return Unit_instance;
    };
  }
  function api$lambda_4($g) {
    return function (t) {
      return $g.io(valueOf(t));
    };
  }
  function api$lambda_5($g) {
    return function () {
      return $g.ho();
    };
  }
  function api$lambda_6($g) {
    return function () {
      $g.mh();
      return Unit_instance;
    };
  }
  function api$lambda_7($g) {
    return function (n) {
      $g.po(n);
      return Unit_instance;
    };
  }
  function api$lambda_8($g) {
    return function (t) {
      $g.no(valueOf(t));
      return Unit_instance;
    };
  }
  function api$lambda_9($g) {
    return function () {
      $g.eo();
      return Unit_instance;
    };
  }
  function api$lambda_10($g) {
    return function () {
      $g.oo();
      return Unit_instance;
    };
  }
  function api$lambda_11($g) {
    return function () {
      $g.xm();
      return Unit_instance;
    };
  }
  function api$lambda_12($g) {
    return function () {
      return $g.ym();
    };
  }
  function api$lambda_13($g) {
    return function () {
      $g.vm();
      return Unit_instance;
    };
  }
  function api$lambda_14($g) {
    return function (on) {
      $g.fa_1.ge_1 = on;
      return Unit_instance;
    };
  }
  function api$lambda_15($s, $g) {
    return function (today) {
      var r = api$day($s.gr(today));
      $g.lh();
      return r;
    };
  }
  function api$lambda_16($g) {
    return function (l, t, r, b) {
      var d = density();
      $g.fa_1.r13(l * d, t * d, r * d, b * d);
      return Unit_instance;
    };
  }
  function api$lambda_17($g) {
    return function (x, y) {
      var d = density();
      return $g.tn(x * d, y * d);
    };
  }
  function api$lambda_18($g) {
    return function (on) {
      $g.fa_1.l13(on);
      return Unit_instance;
    };
  }
  function api$lambda_19($g) {
    return function (x) {
      return $g.yb(api$m(x));
    };
  }
  function api$lambda_20($g) {
    return function (x) {
      var k = api$m(x);
      var tmp = 0;
      var tmp_0 = $g.yb(k);
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = Array(tmp_0);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        tmp_1[tmp_2] = $g.gl(k, tmp_2 + 1 | 0);
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  function api$lambda_21($s, $g) {
    return function (fleet, scenery, hour) {
      $s.tq(fleet);
      $s.om(scenery);
      $s.qm(hour);
      $g.lm();
      return Unit_instance;
    };
  }
  function api$lambda_22($s) {
    return function (k, d) {
      return $s.ac(k, d);
    };
  }
  function api$lambda_23($s, $g) {
    return function (k, x) {
      $s.li(k, false, x);
      $g.lm();
      return Unit_instance;
    };
  }
  function api$lambda_24($s, $g) {
    return function (today) {
      var t = thing();
      t.coins = $s.hl();
      // Inline function 'kotlin.collections.map' call
      var this_0 = get_entries();
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s = this_0.g();
      while (_iterator__ex2g4s.h()) {
        var item = _iterator__ex2g4s.i();
        var tmp$ret$2 = $s.oq(item);
        destination.f(tmp$ret$2);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      t.open = copyToArray(destination);
      // Inline function 'kotlin.collections.map' call
      var this_1 = get_entries();
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
      var _iterator__ex2g4s_0 = this_1.g();
      while (_iterator__ex2g4s_0.h()) {
        var item_0 = _iterator__ex2g4s_0.i();
        var tmp$ret$6 = $s.qq(item_0);
        destination_0.f(tmp$ret$6);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      t.sums = copyToArray(destination_0);
      t.last = $s.bn().vb_1;
      var tmp0_safe_receiver = $g.ni();
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        var r = thing();
        r.mode = tmp0_safe_receiver.q9_1.vb_1;
        r.number = tmp0_safe_receiver.r9_1;
        tmp = r;
      }
      t.run = tmp;
      t.wins = $s.rq();
      t.fleet = $s.mm();
      t.scenery = $s.nm();
      t.hour = $s.pm();
      var n = $s.dr(today);
      t.streak = n;
      t.done = $s.cr(today);
      t.tickets = $s.ar();
      t.goal = nextMilestone(n);
      t.goalPrize = api$gift(milestone(nextMilestone(n)));
      t.lost = $s.er(today);
      t.giftReady = $s.wq(today);
      t.giftDay = $s.wq(today) ? $s.uq() : $s.vq();
      // Inline function 'kotlin.collections.map' call
      var this_2 = get_GIFTS();
      // Inline function 'kotlin.collections.mapTo' call
      var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
      var _iterator__ex2g4s_1 = this_2.g();
      while (_iterator__ex2g4s_1.h()) {
        var item_1 = _iterator__ex2g4s_1.i();
        var tmp$ret$12 = api$gift(item_1);
        destination_1.f(tmp$ret$12);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      t.gifts = copyToArray(destination_1);
      return t;
    };
  }
  function api$lambda_25($s) {
    return function () {
      var a = Daylight_getInstance().gs(today(), minute(), $s.nm(), $s.pm());
      var t = thing();
      t.season = a.wr_1;
      t.fest = a.xr_1;
      t.light = a.yr_1;
      t.night = a.zr_1;
      return t;
    };
  }
  function api$lambda_26($s) {
    return function () {
      return $s.yq(Almanac_getInstance().ur(today()));
    };
  }
  function api$lambda_27($s, $g) {
    return function (times) {
      var r = api$gift($s.zq(Almanac_getInstance().ur(today()), times));
      $g.lh();
      return r;
    };
  }
  function api$lambda_28() {
    _init_properties_Main_kt__xi25uv();
    return api$gift(get_FEST());
  }
  function api$lambda_29($g) {
    return function (on) {
      $g.fa_1.je_1 = on;
      return Unit_instance;
    };
  }
  function api$lambda_30($s) {
    return function (x, n) {
      return $s.pq(api$m(x), n);
    };
  }
  function api$lambda_31($s, $g) {
    return function (today, times) {
      var r = api$gift($s.xq(today, times));
      $g.lh();
      return r;
    };
  }
  function api$lambda_32($s, $g) {
    return function (today) {
      var r = api$day($s.fr(today));
      var tmp;
      if (r != null) {
        $g.lh();
        tmp = Unit_instance;
      }
      return r;
    };
  }
  function main$lambda($canvas, $gl) {
    return function () {
      load_0($canvas, $gl);
      return Unit_instance;
    };
  }
  function fetch$lambda$lambda($name, $files, $turn, $done) {
    return function () {
      fetch_0($name, $files, $turn + 1 | 0, $done);
      return Unit_instance;
    };
  }
  function fetch$lambda($turn, $name, $files, $done) {
    return function () {
      var tmp = fetch$lambda$lambda($name, $files, $turn, $done);
      // Inline function 'kotlin.math.min' call
      var a = $turn;
      // Inline function 'kotlin.math.min' call
      var b = 400 << Math.min(a, 5);
      var tmp$ret$1 = Math.min(8000, b);
      return get_window().setTimeout(tmp, tmp$ret$1);
    };
  }
  function fetch$lambda_0($name) {
    return function (r) {
      var tmp;
      if (r.ok == true) {
        tmp = r.arrayBuffer();
      } else {
        throw IllegalStateException_init_$Create$_0($name);
      }
      return tmp;
    };
  }
  function fetch$lambda_1($files, $name, $done) {
    return function (b) {
      var tmp0 = $files;
      var tmp2 = $name;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.collections.set' call
      var value = new Int8Array(b);
      tmp0.d3(tmp2, value);
      $done();
      return Unit_instance;
    };
  }
  function fetch$lambda_2($again) {
    return function (_unused_var__etf5q3) {
      return $again();
    };
  }
  function picture$lambda($done, $p) {
    return function () {
      $done($p);
      return Unit_instance;
    };
  }
  function picture$lambda$lambda($name, $turn, $done) {
    return function () {
      picture_0($name, $turn + 1 | 0, $done);
      return Unit_instance;
    };
  }
  function picture$lambda_0($turn, $name, $done) {
    return function () {
      var tmp = picture$lambda$lambda($name, $turn, $done);
      // Inline function 'kotlin.math.min' call
      var a = $turn;
      // Inline function 'kotlin.math.min' call
      var b = 400 << Math.min(a, 5);
      var tmp$ret$1 = Math.min(8000, b);
      return get_window().setTimeout(tmp, tmp$ret$1);
    };
  }
  function load$ready$lambda() {
    _init_properties_Main_kt__xi25uv();
    return Unit_instance;
  }
  function load$ready$lambda_0($pictures, $n) {
    return function (p) {
      var tmp0 = $pictures;
      // Inline function 'kotlin.collections.set' call
      var key = $n;
      tmp0.d3(key, p);
      return Unit_instance;
    };
  }
  function load$ready(waiting, all, $canvas, $gl, files, pictures, first, shore) {
    waiting._v = waiting._v - 1 | 0;
    var tmp0_safe_receiver = get_window().ui;
    if ((tmp0_safe_receiver == null ? null : tmp0_safe_receiver.progress) != null) {
      get_window().ui.progress((all - waiting._v | 0) / all);
    }
    if (waiting._v === 0) {
      run_0($canvas, $gl, files, pictures);
      var inductionVariable = 0;
      var last = get_FLEETS().j() - 1 | 0;
      if (inductionVariable <= last)
        do {
          var f = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(f === first)) {
            var _iterator__ex2g4s = meshes(f).g();
            while (_iterator__ex2g4s.h()) {
              var n = _iterator__ex2g4s.i();
              fetch_0(n, files, VOID, load$ready$lambda);
            }
          }
        }
         while (inductionVariable <= last);
      var inductionVariable_0 = 0;
      if (inductionVariable_0 <= 3)
        do {
          var i = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var _iterator__ex2g4s_0 = plus_1(Daylight_getInstance().ws(i), shore + i + '.webp').g();
          while (_iterator__ex2g4s_0.h()) {
            var n_0 = _iterator__ex2g4s_0.i();
            // Inline function 'kotlin.collections.contains' call
            // Inline function 'kotlin.collections.containsKey' call
            if (!(isInterface(pictures, KtMap) ? pictures : THROW_CCE()).m1(n_0)) {
              picture_0(n_0, VOID, load$ready$lambda_0(pictures, n_0));
            }
          }
        }
         while (inductionVariable_0 <= 3);
    }
  }
  function load$lambda($pictures, $n, $waiting, $all, $canvas, $gl, $files, $first, $shore) {
    return function (p) {
      var tmp0 = $pictures;
      // Inline function 'kotlin.collections.set' call
      var key = $n;
      tmp0.d3(key, p);
      load$ready($waiting, $all, $canvas, $gl, $files, $pictures, $first, $shore);
      return Unit_instance;
    };
  }
  function load$lambda_0($waiting, $all, $canvas, $gl, $files, $pictures, $first, $shore) {
    return function () {
      load$ready($waiting, $all, $canvas, $gl, $files, $pictures, $first, $shore);
      return Unit_instance;
    };
  }
  function run$ahead$lambda($pictures, $f) {
    return function (p) {
      var tmp0 = $pictures;
      // Inline function 'kotlin.collections.set' call
      var key = $f;
      tmp0.d3(key, p);
      return Unit_instance;
    };
  }
  function run$loop$ref($last, $before, $gaps, $turn, $gap, $steady, $began, $game) {
    return constructCallableReference(function (p0) {
      run$loop($last, $before, $gaps, $turn, $gap, $steady, $began, $game, p0);
      return Unit_instance;
    }, 1, 0, 5, 'loop', [$last, $before, $gaps, $turn, $gap, $steady, $began, $game]);
  }
  function run$ahead(asked, game, $pictures, m, n) {
    if (asked.f(m.vb_1 + n)) {
      var tmp;
      if (game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = game._v;
      }
      var tmp0_safe_receiver = tmp.rm(m, n);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.collections.contains' call
        // Inline function 'kotlin.collections.containsKey' call
        if (!(isInterface($pictures, KtMap) ? $pictures : THROW_CCE()).m1(tmp0_safe_receiver)) {
          picture_0(tmp0_safe_receiver, VOID, run$ahead$lambda($pictures, tmp0_safe_receiver));
        }
      }
    }
  }
  function run$o$work$lambda($done, $job) {
    return function () {
      $done($job());
      return Unit_instance;
    };
  }
  function run$host$1($game, $asked, $pictures) {
    this.s1b_1 = $game;
    this.t1b_1 = $asked;
    this.u1b_1 = $pictures;
  }
  protoOf(run$host$1).qo = function (h) {
    get_window().hud = h.toString();
    var o = thing();
    o.phase = h.ro_1.r1_1;
    o.mode = h.so_1.vb_1;
    o.number = h.to_1;
    o.hard = h.uo_1;
    o.coins = h.vo_1;
    // Inline function 'kotlin.collections.map' call
    var this_0 = h.wo_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var t = thing();
      t.id = item.q9_1.r1_1;
      t.n = item.r9_1;
      t.price = item.q9_1.lo_1;
      destination.f(t);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.tools = copyToArray(destination);
    o.done = h.xo_1;
    o.total = h.yo_1;
    o.choosing = h.zo_1;
    o.thinking = h.ap_1;
    var tmp0_safe_receiver = h.bp_1;
    o.offer = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.r1_1;
    var tmp1_safe_receiver = h.bp_1;
    o.offerPrice = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.lo_1;
    o.offerSpot = h.cp_1;
    o.spotPrice = h.dp_1;
    o.canSpot = h.ep_1;
    o.rescue = h.qp_1.r1_1;
    o.stars = h.fp_1;
    o.reward = h.gp_1;
    o.doubled = h.hp_1;
    o.note = h.ip_1.r1_1;
    o.noteValue = h.jp_1;
    o.noteId = h.kp_1;
    o.coach = h.lp_1;
    o.clock = h.mp_1;
    o.late = h.np_1;
    o.timePrice = h.op_1;
    o.bonus = h.pp_1;
    if (get_window().ui != null) {
      get_window().ui.hud(o);
    }
    if (h.ro_1.equals(Phase_HOME_getInstance())) {
      var _iterator__ex2g4s_0 = get_entries().g();
      while (_iterator__ex2g4s_0.h()) {
        var m = _iterator__ex2g4s_0.i();
        var tmp;
        if (this.s1b_1._v == null) {
          throwUninitializedPropertyAccessException('game');
        } else {
          tmp = this.s1b_1._v;
        }
        run$ahead(this.t1b_1, this.s1b_1, this.u1b_1, m, tmp.ea_1.oq(m));
      }
    } else {
      run$ahead(this.t1b_1, this.s1b_1, this.u1b_1, h.so_1, h.to_1 + 1 | 0);
    }
  };
  protoOf(run$host$1).nh = function (kind, color, value) {
    if (get_window().ui != null) {
      get_window().ui.cue(kind.r1_1, value);
    }
  };
  protoOf(run$host$1).qk = function (job, done) {
    get_window().setTimeout(run$o$work$lambda(done, job), 0);
  };
  function run$lambda($files) {
    return function (it) {
      return getValue($files, it);
    };
  }
  function run$lambda_0($files) {
    return function (it) {
      return getValue($files, 'mesh/' + it + '.bin');
    };
  }
  function run$lambda_1($files) {
    return function (f) {
      var tmp0 = meshes(f);
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.all' call
        var tmp;
        if (isInterface(tmp0, Collection)) {
          tmp = tmp0.p();
        } else {
          tmp = false;
        }
        if (tmp) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.g();
        while (_iterator__ex2g4s.h()) {
          var element = _iterator__ex2g4s.i();
          if (!$files.m1(element)) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
        }
        tmp$ret$0 = true;
      }
      return tmp$ret$0;
    };
  }
  function minute$ref() {
    return constructCallableReference(function () {
      return minute();
    }, 0, 0, 6, 'minute');
  }
  function today$ref() {
    return constructCallableReference(function () {
      return today();
    }, 0, 0, 7, 'today');
  }
  function run$lambda_2(it) {
    _init_properties_Main_kt__xi25uv();
    get_window().pace = it;
    return Unit_instance;
  }
  function run$lambda_3($canvas, $game) {
    return function (name, w, h, zoom) {
      $canvas.width = w;
      $canvas.height = h;
      var z = zoom;
      var tmp1_elvis_lhs = z == null ? null : z[2];
      var k = tmp1_elvis_lhs == null ? 1.0 : tmp1_elvis_lhs;
      var tmp3_elvis_lhs = z == null ? null : z[0];
      var x = (tmp3_elvis_lhs == null ? 0.5 : tmp3_elvis_lhs) * w;
      var tmp5_elvis_lhs = z == null ? null : z[1];
      var y = (tmp5_elvis_lhs == null ? 0.5 : tmp5_elvis_lhs) * h;
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.fa_1.r13((w * 0.02 - x) * k + (w / 2 | 0), (h * 0.09 - y) * k + (h / 2 | 0), (w * 0.98 - x) * k + (w / 2 | 0), (h * 0.86 - y) * k + (h / 2 | 0));
      var tmp_0;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_0 = $game._v;
      }
      tmp_0.fa_1.q13();
      var tmp_1;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_1 = $game._v;
      }
      tmp_1.fa_1.t13(w, h);
      var tmp_2;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_2 = $game._v;
      }
      tmp_2.fa_1.u13(0.0);
      return new Promise(function (d) {
        $canvas.toBlob(function (b) {
          fetch('/shot/' + name, {method: 'POST', body: b}).then(function () {
            d(name);
          });
        });
      });
    };
  }
  function run$lambda_4($game) {
    return function (a) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.fa_1.n13(a);
      return Unit_instance;
    };
  }
  function run$lambda_5($canvas, $game) {
    return function (name, w, h, x, z, d_0, a) {
      $canvas.width = w;
      $canvas.height = h;
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.fa_1.o13(x, z, d_0, a);
      var tmp_0;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_0 = $game._v;
      }
      tmp_0.fa_1.t13(w, h);
      var tmp_1;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_1 = $game._v;
      }
      tmp_1.fa_1.u13(0.0);
      return new Promise(function (d) {
        $canvas.toBlob(function (b) {
          fetch('/shot/' + name, {method: 'POST', body: b}).then(function () {
            d(name);
          });
        });
      });
    };
  }
  function run$lambda_6($files) {
    return function (n, b) {
      var tmp0 = $files instanceof HashMap ? $files : THROW_CCE();
      var tmp2 = 'mesh/' + n + '.bin';
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.collections.set' call
      var value = new Int8Array(b);
      tmp0.d3(tmp2, value);
      return Unit_instance;
    };
  }
  function run$fit($canvas, game) {
    var d = density();
    var tmp = get_window().innerWidth;
    var w = numberToInt(numberToDouble(isNumber(tmp) ? tmp : THROW_CCE()) * d);
    var tmp_0 = get_window().innerHeight;
    var h = numberToInt(numberToDouble(isNumber(tmp_0) ? tmp_0 : THROW_CCE()) * d);
    $canvas.width = w;
    $canvas.height = h;
    if (get_window().ui == null) {
      var tmp_1;
      if (game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_1 = game._v;
      }
      tmp_1.fa_1.r13(w * 0.02, h * 0.09, w * 0.98, h * 0.86);
    }
    var tmp_2;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_2 = game._v;
    }
    tmp_2.fa_1.t13(w, h);
    if (get_window().ui != null) {
      get_window().ui.place();
    }
  }
  function run$lambda_7($canvas, $game) {
    return function () {
      run$fit($canvas, $game);
      return Unit_instance;
    };
  }
  function run$lambda_8($kept) {
    return function (e) {
      $kept._v = get_window().PORTAL.held == true && e.isPrimary != false ? e : null;
      return Unit_instance;
    };
  }
  function run$lambda_9($kept, $game, $canvas) {
    return function (e) {
      var k = $kept._v;
      $kept._v = null;
      var tmp;
      var tmp_0;
      var tmp_1;
      if (k != null && get_window().PORTAL.held != true) {
        var tmp_2;
        if ($game._v == null) {
          throwUninitializedPropertyAccessException('game');
        } else {
          tmp_2 = $game._v;
        }
        tmp_1 = !tmp_2.sn();
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        var tmp_3 = e.timeStamp;
        var tmp_4 = numberToDouble(isNumber(tmp_3) ? tmp_3 : THROW_CCE());
        var tmp_5 = k.timeStamp;
        tmp_0 = tmp_4 - numberToDouble(isNumber(tmp_5) ? tmp_5 : THROW_CCE()) < 700;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        $canvas.asDynamic().onpointerdown(k);
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function run$lambda_10($game, $canvas) {
    return function (e) {
      var tmp;
      var tmp_0;
      if (get_window().PORTAL.held != true) {
        var tmp_1;
        if (e.isPrimary != false) {
          tmp_1 = true;
        } else {
          var tmp_2;
          if ($game._v == null) {
            throwUninitializedPropertyAccessException('game');
          } else {
            tmp_2 = $game._v;
          }
          tmp_1 = !tmp_2.sn();
        }
        tmp_0 = tmp_1;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        if (get_window().ui != null) {
          get_window().ui.wake();
        }
        var tmp_3 = $canvas.width;
        var tmp_4 = numberToDouble(isNumber(tmp_3) ? tmp_3 : THROW_CCE());
        var tmp_5 = get_window().innerWidth;
        var d = tmp_4 / numberToDouble(isNumber(tmp_5) ? tmp_5 : THROW_CCE());
        var tmp_6;
        if ($game._v == null) {
          throwUninitializedPropertyAccessException('game');
        } else {
          tmp_6 = $game._v;
        }
        var tmp_7 = tmp_6;
        var tmp_8 = e.clientX;
        var tmp_9 = numberToDouble(isNumber(tmp_8) ? tmp_8 : THROW_CCE()) * d;
        var tmp_10 = e.clientY;
        tmp_7.in(tmp_9, numberToDouble(isNumber(tmp_10) ? tmp_10 : THROW_CCE()) * d);
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function run$at($canvas, e, job) {
    var tmp = $canvas.width;
    var tmp_0 = numberToDouble(isNumber(tmp) ? tmp : THROW_CCE());
    var tmp_1 = get_window().innerWidth;
    var d = tmp_0 / numberToDouble(isNumber(tmp_1) ? tmp_1 : THROW_CCE());
    var tmp_2 = e.clientX;
    var tmp_3 = numberToDouble(isNumber(tmp_2) ? tmp_2 : THROW_CCE()) * d;
    var tmp_4 = e.clientY;
    job(tmp_3, numberToDouble(isNumber(tmp_4) ? tmp_4 : THROW_CCE()) * d);
  }
  function Game$drag$ref(p0) {
    return constructCallableReference(function (p0_0, p1) {
      p0.mn(p0_0, p1);
      return Unit_instance;
    }, 2, 0, 8, 'drag', [p0]);
  }
  function run$lambda_11($game, $canvas) {
    return function (e) {
      var tmp;
      if (e.isPrimary != false) {
        var tmp_0;
        if ($game._v == null) {
          throwUninitializedPropertyAccessException('game');
        } else {
          tmp_0 = $game._v;
        }
        run$at($canvas, e, Game$drag$ref(tmp_0));
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function Game$release$ref(p0) {
    return constructCallableReference(function (p0_0, p1) {
      p0.on(p0_0, p1);
      return Unit_instance;
    }, 2, 0, 9, 'release', [p0]);
  }
  function run$lambda_12($game, $canvas) {
    return function (e) {
      var tmp;
      if (e.isPrimary != false) {
        var tmp_0;
        if ($game._v == null) {
          throwUninitializedPropertyAccessException('game');
        } else {
          tmp_0 = $game._v;
        }
        run$at($canvas, e, Game$release$ref(tmp_0));
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function run$lambda_13($game) {
    return function (e) {
      var tmp;
      if (e.isPrimary != false) {
        var tmp_0;
        if ($game._v == null) {
          throwUninitializedPropertyAccessException('game');
        } else {
          tmp_0 = $game._v;
        }
        tmp_0.qn();
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function run$lambda_14(e) {
    _init_properties_Main_kt__xi25uv();
    return function () {
      try {
        e.target.setPointerCapture(e.pointerId);
      } catch (x) {
      }
      return void 3;
    }();
  }
  function run$lambda_15($game) {
    return function (n, dt) {
      // Inline function 'kotlin.repeat' call
      var inductionVariable = 0;
      if (inductionVariable < n)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp;
          if ($game._v == null) {
            throwUninitializedPropertyAccessException('game');
          } else {
            tmp = $game._v;
          }
          tmp.fa_1.u13(dt);
        }
         while (inductionVariable < n);
      return Unit_instance;
    };
  }
  function run$loop(last, before, gaps, turn, gap, steady, began, game, t) {
    get_window().requestAnimationFrame(run$loop$ref(last, before, gaps, turn, gap, steady, began, game));
    if (get_window().PORTAL.held == true || get_document().hidden == true) {
      last._v = 0.0;
      before._v = 0.0;
      return Unit_instance;
    }
    if (get_soft() && t - last._v < 80)
      return Unit_instance;
    if (!(before._v === 0.0) && t > before._v) {
      var _unary__edvuaz = turn._v;
      turn._v = _unary__edvuaz + 1 | 0;
      gaps[_unary__edvuaz & 3] = (t - before._v) / 1000;
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var inductionVariable = 0;
      var last_0 = gaps.length;
      while (inductionVariable < last_0) {
        var element = gaps[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (element > 0) {
          destination.f(element);
        }
      }
      gap._v = min(destination);
    }
    before._v = t;
    if (!(last._v === 0.0) && !Pace_instance.hq(numberToLong((t - last._v) * 1000000.0), steady.up_1))
      return Unit_instance;
    var first = last._v === 0.0;
    var dt = first ? 1 / 60.0 : (t - last._v) / 1000;
    last._v = t;
    if (first) {
      began._v = t;
    }
    if (!get_soft()) {
      Ease_instance.q1b(dt);
      if (t - began._v > 5000) {
        steady.fq(dt, gap._v * Pace_instance.iq(1 / gap._v, steady.up_1), steady.up_1);
      }
    }
    get_window().held = steady.up_1;
    var tmp;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp = game._v;
    }
    tmp.fa_1.u13(dt);
  }
  function run$lambda_16($game) {
    return function (m, n) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      var tmp_0 = tmp;
      // Inline function 'kotlin.text.uppercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$0 = m.toUpperCase();
      tmp_0.fn(valueOf_0(tmp$ret$0), n);
      return Unit_instance;
    };
  }
  function run$lambda_17($game) {
    return function (on) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.ab_1 = on;
      return Unit_instance;
    };
  }
  function run$lambda_18($game) {
    return function (t) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.db_1 = t;
      return Unit_instance;
    };
  }
  function run$lambda_19($game) {
    return function (fleet, scenery, hour) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.ea_1.tq(fleet);
      var tmp_0;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_0 = $game._v;
      }
      tmp_0.ea_1.om(scenery);
      var tmp_1;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_1 = $game._v;
      }
      var tmp_2 = tmp_1.ea_1;
      tmp_2.qm(hour == null ? -1 : hour);
      var tmp_3;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_3 = $game._v;
      }
      tmp_3.lm();
      return Unit_instance;
    };
  }
  var properties_initialized_Main_kt_gqj46d;
  function _init_properties_Main_kt__xi25uv() {
    if (!properties_initialized_Main_kt_gqj46d) {
      properties_initialized_Main_kt_gqj46d = true;
      window_0 = window;
      document_0 = document;
      south$delegate = lazy(south$delegate$lambda);
      soft$delegate = lazy(soft$delegate$lambda);
    }
  }
  function mainWrapper() {
    main();
  }
  function Mesh(vao, buffers) {
    this.v1b_1 = vao;
    this.w1b_1 = buffers;
  }
  function compile($this, type, src) {
    var s = $this.x1b_1.createShader(type);
    $this.x1b_1.shaderSource(s, src);
    $this.x1b_1.compileShader(s);
    if (!$this.x1b_1.getShaderParameter(s, $this.x1b_1.COMPILE_STATUS)) {
      // Inline function 'kotlin.error' call
      var message = 'shader: ' + $this.x1b_1.getShaderInfoLog(s);
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    return s;
  }
  function slots($this) {
    var inductionVariable = 4;
    if (inductionVariable <= 7)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.x1b_1.enableVertexAttribArray(i);
        $this.x1b_1.vertexAttribDivisor(i, 1);
      }
       while (inductionVariable <= 7);
  }
  function point($this, o) {
    $this.x1b_1.bindBuffer($this.x1b_1.ARRAY_BUFFER, $this.d1c_1);
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.x1b_1.vertexAttribPointer(4 + i | 0, 4, $this.x1b_1.FLOAT, false, 64, o + imul(16, i) | 0);
      }
       while (inductionVariable <= 3);
  }
  function switch_0($this, what, on) {
    if (on)
      $this.x1b_1.enable(what);
    else
      $this.x1b_1.disable(what);
  }
  function filter($this, min, mag, s) {
    $this.x1b_1.texParameteri($this.x1b_1.TEXTURE_2D, $this.x1b_1.TEXTURE_MIN_FILTER, min);
    $this.x1b_1.texParameteri($this.x1b_1.TEXTURE_2D, $this.x1b_1.TEXTURE_MAG_FILTER, mag);
    $this.x1b_1.texParameteri($this.x1b_1.TEXTURE_2D, $this.x1b_1.TEXTURE_WRAP_S, s);
    $this.x1b_1.texParameteri($this.x1b_1.TEXTURE_2D, $this.x1b_1.TEXTURE_WRAP_T, $this.x1b_1.CLAMP_TO_EDGE);
  }
  function WebGpu$image$ask$lambda($p, this$0, $id, $t, $side) {
    return function () {
      image$fill(this$0, $id, $t, $side, $p);
      return Unit_instance;
    };
  }
  function WebGpu$image$ask$lambda$lambda($turn, $name, this$0, $id, $t, $side) {
    return function () {
      image$ask($name, this$0, $id, $t, $side, $turn + 1 | 0);
      return Unit_instance;
    };
  }
  function WebGpu$image$ask$lambda_0(this$0, $id, $t, $turn, $name, $side) {
    return function () {
      var tmp;
      if (this$0.k1c_1.o($id) === $t) {
        var tmp_0 = WebGpu$image$ask$lambda$lambda($turn, $name, this$0, $id, $t, $side);
        // Inline function 'kotlin.comparisons.minOf' call
        var a = $turn;
        // Inline function 'kotlin.comparisons.minOf' call
        var b = 400 << Math.min(a, 5);
        var tmp$ret$1 = Math.min(8000, b);
        get_window().setTimeout(tmp_0, tmp$ret$1);
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function image$fill(this$0, id, t, side, p) {
    if (this$0.k1c_1.o(id) !== t)
      return Unit_instance;
    this$0.x1b_1.activeTexture(this$0.x1b_1.TEXTURE1);
    this$0.x1b_1.bindTexture(this$0.x1b_1.TEXTURE_2D, t);
    this$0.x1b_1.pixelStorei(this$0.x1b_1.UNPACK_COLORSPACE_CONVERSION_WEBGL, this$0.x1b_1.NONE);
    this$0.x1b_1.texImage2D(this$0.x1b_1.TEXTURE_2D, 0, this$0.x1b_1.RGBA, this$0.x1b_1.RGBA, this$0.x1b_1.UNSIGNED_BYTE, p);
    this$0.x1b_1.generateMipmap(this$0.x1b_1.TEXTURE_2D);
    filter(this$0, this$0.x1b_1.LINEAR_MIPMAP_LINEAR, this$0.x1b_1.LINEAR, side);
  }
  function image$ask($name, this$0, id, t, side, turn) {
    var p = new Image();
    p.onload = WebGpu$image$ask$lambda(p, this$0, id, t, side);
    p.onerror = WebGpu$image$ask$lambda_0(this$0, id, t, turn, $name, side);
    p.src = $name;
  }
  function WebGpu(gl, glyphs, pictures) {
    this.x1b_1 = gl;
    this.y1b_1 = glyphs;
    this.z1b_1 = pictures;
    this.a1c_1 = ArrayList_init_$Create$();
    this.b1c_1 = ArrayList_init_$Create$();
    this.c1c_1 = ArrayList_init_$Create$();
    this.d1c_1 = this.x1b_1.createBuffer();
    this.e1c_1 = 0;
    this.f1c_1 = 1.0;
    this.g1c_1 = null;
    this.h1c_1 = null;
    this.i1c_1 = 0;
    this.j1c_1 = this.x1b_1.createTexture();
    this.x1b_1.bindTexture(this.x1b_1.TEXTURE_2D, this.j1c_1);
    this.x1b_1.pixelStorei(this.x1b_1.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    this.x1b_1.texImage2D(this.x1b_1.TEXTURE_2D, 0, this.x1b_1.RGBA, this.x1b_1.RGBA, this.x1b_1.UNSIGNED_BYTE, this.y1b_1);
    this.x1b_1.pixelStorei(this.x1b_1.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    this.x1b_1.generateMipmap(this.x1b_1.TEXTURE_2D);
    this.x1b_1.texParameteri(this.x1b_1.TEXTURE_2D, this.x1b_1.TEXTURE_MIN_FILTER, this.x1b_1.LINEAR_MIPMAP_LINEAR);
    this.x1b_1.texParameteri(this.x1b_1.TEXTURE_2D, this.x1b_1.TEXTURE_MAG_FILTER, this.x1b_1.LINEAR);
    this.k1c_1 = ArrayList_init_$Create$();
  }
  protoOf(WebGpu).uw = function (vs, fs) {
    var p = this.x1b_1.createProgram();
    this.x1b_1.attachShader(p, compile(this, this.x1b_1.VERTEX_SHADER, vs));
    this.x1b_1.attachShader(p, compile(this, this.x1b_1.FRAGMENT_SHADER, fs));
    this.x1b_1.linkProgram(p);
    if (!this.x1b_1.getProgramParameter(p, this.x1b_1.LINK_STATUS)) {
      // Inline function 'kotlin.error' call
      var message = 'link: ' + this.x1b_1.getProgramInfoLog(p);
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    this.a1c_1.f(p);
    return this.a1c_1.j() - 1 | 0;
  };
  protoOf(WebGpu).vw = function (program) {
    this.x1b_1.useProgram(this.a1c_1.o(program));
  };
  protoOf(WebGpu).ww = function (program, name) {
    var tmp0_elvis_lhs = this.x1b_1.getUniformLocation(this.a1c_1.o(program), name);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return -1;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var u = tmp;
    this.b1c_1.f(u);
    return this.b1c_1.j() - 1 | 0;
  };
  protoOf(WebGpu).xw = function (u, m) {
    if (u >= 0) {
      this.x1b_1.uniformMatrix4fv(this.b1c_1.o(u), false, m);
    }
  };
  protoOf(WebGpu).yw = function (u, x) {
    if (u >= 0) {
      this.x1b_1.uniform1f(this.b1c_1.o(u), x);
    }
  };
  protoOf(WebGpu).zw = function (u, x, y, z) {
    if (u >= 0) {
      this.x1b_1.uniform3f(this.b1c_1.o(u), x, y, z);
    }
  };
  protoOf(WebGpu).ax = function (u, x, y, z, w) {
    if (u >= 0) {
      this.x1b_1.uniform4f(this.b1c_1.o(u), x, y, z, w);
    }
  };
  protoOf(WebGpu).bx = function (u, unit) {
    if (u >= 0) {
      this.x1b_1.uniform1i(this.b1c_1.o(u), unit);
    }
  };
  protoOf(WebGpu).cx = function (data, vertexAt, vertexBytes, indexAt, indexBytes) {
    var v = this.x1b_1.createVertexArray();
    this.x1b_1.bindVertexArray(v);
    var a = this.x1b_1.createBuffer();
    var b = this.x1b_1.createBuffer();
    var d = data;
    this.x1b_1.bindBuffer(this.x1b_1.ARRAY_BUFFER, a);
    this.x1b_1.bufferData(this.x1b_1.ARRAY_BUFFER, d.subarray(vertexAt, vertexAt + vertexBytes | 0), this.x1b_1.STATIC_DRAW);
    this.x1b_1.bindBuffer(this.x1b_1.ELEMENT_ARRAY_BUFFER, b);
    this.x1b_1.bufferData(this.x1b_1.ELEMENT_ARRAY_BUFFER, d.subarray(indexAt, indexAt + indexBytes | 0), this.x1b_1.STATIC_DRAW);
    this.x1b_1.enableVertexAttribArray(0);
    this.x1b_1.vertexAttribPointer(0, 3, this.x1b_1.FLOAT, false, 24, 0);
    this.x1b_1.enableVertexAttribArray(1);
    this.x1b_1.vertexAttribPointer(1, 4, this.x1b_1.BYTE, true, 24, 12);
    var inductionVariable = 0;
    if (inductionVariable <= 1)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.x1b_1.enableVertexAttribArray(2 + i | 0);
        this.x1b_1.vertexAttribPointer(2 + i | 0, 4, this.x1b_1.UNSIGNED_BYTE, true, 24, 16 + imul(4, i) | 0);
      }
       while (inductionVariable <= 1);
    slots(this);
    point(this, 0);
    this.x1b_1.bindVertexArray(null);
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = [a, b];
    this.c1c_1.f(new Mesh(v, tmp$ret$0));
    return this.c1c_1.j() - 1 | 0;
  };
  protoOf(WebGpu).dx = function () {
    var v = this.x1b_1.createVertexArray();
    this.x1b_1.bindVertexArray(v);
    var a = this.x1b_1.createBuffer();
    this.x1b_1.bindBuffer(this.x1b_1.ARRAY_BUFFER, a);
    var tmp = this.x1b_1.ARRAY_BUFFER;
    // Inline function 'kotlin.floatArrayOf' call
    var tmp$ret$0 = new Float32Array([-1.0, -1.0, 1.0, -1.0, -1.0, 1.0, 1.0, 1.0]);
    this.x1b_1.bufferData(tmp, tmp$ret$0, this.x1b_1.STATIC_DRAW);
    this.x1b_1.enableVertexAttribArray(0);
    this.x1b_1.vertexAttribPointer(0, 2, this.x1b_1.FLOAT, false, 0, 0);
    slots(this);
    point(this, 0);
    this.x1b_1.bindVertexArray(null);
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$1 = [a];
    this.c1c_1.f(new Mesh(v, tmp$ret$1));
    return this.c1c_1.j() - 1 | 0;
  };
  protoOf(WebGpu).ex = function (mesh) {
    var tmp0_elvis_lhs = this.c1c_1.o(mesh);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var m = tmp;
    this.x1b_1.deleteVertexArray(m.v1b_1);
    var indexedObject = m.w1b_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var b = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      this.x1b_1.deleteBuffer(b);
    }
    this.c1c_1.r(mesh, null);
  };
  protoOf(WebGpu).fx = function (data, floats) {
    this.x1b_1.bindBuffer(this.x1b_1.ARRAY_BUFFER, this.d1c_1);
    if (imul(floats, 4) > this.e1c_1)
      this.e1c_1 = imul(floats, 6);
    this.x1b_1.bufferData(this.x1b_1.ARRAY_BUFFER, this.e1c_1, this.x1b_1.STREAM_DRAW);
    if (floats > 0) {
      this.x1b_1.bufferSubData(this.x1b_1.ARRAY_BUFFER, 0, data, 0, floats);
    }
  };
  protoOf(WebGpu).gx = function (mesh, indices, byteOffset, count) {
    this.x1b_1.bindVertexArray(ensureNotNull(this.c1c_1.o(mesh)).v1b_1);
    point(this, byteOffset);
    this.x1b_1.drawElementsInstanced(this.x1b_1.TRIANGLES, indices, this.x1b_1.UNSIGNED_SHORT, 0, count);
  };
  protoOf(WebGpu).hx = function (mesh, byteOffset, count) {
    this.x1b_1.bindVertexArray(ensureNotNull(this.c1c_1.o(mesh)).v1b_1);
    point(this, byteOffset);
    this.x1b_1.drawArraysInstanced(this.x1b_1.TRIANGLE_STRIP, 0, 4, count);
  };
  protoOf(WebGpu).ix = function (size) {
    this.i1c_1 = size;
    this.g1c_1 = this.x1b_1.createTexture();
    this.x1b_1.bindTexture(this.x1b_1.TEXTURE_2D, this.g1c_1);
    this.x1b_1.texStorage2D(this.x1b_1.TEXTURE_2D, 1, this.x1b_1.DEPTH_COMPONENT24, size, size);
    this.x1b_1.texParameteri(this.x1b_1.TEXTURE_2D, this.x1b_1.TEXTURE_MIN_FILTER, this.x1b_1.LINEAR);
    this.x1b_1.texParameteri(this.x1b_1.TEXTURE_2D, this.x1b_1.TEXTURE_MAG_FILTER, this.x1b_1.LINEAR);
    this.x1b_1.texParameteri(this.x1b_1.TEXTURE_2D, this.x1b_1.TEXTURE_WRAP_S, this.x1b_1.CLAMP_TO_EDGE);
    this.x1b_1.texParameteri(this.x1b_1.TEXTURE_2D, this.x1b_1.TEXTURE_WRAP_T, this.x1b_1.CLAMP_TO_EDGE);
    this.x1b_1.texParameteri(this.x1b_1.TEXTURE_2D, this.x1b_1.TEXTURE_COMPARE_MODE, this.x1b_1.COMPARE_REF_TO_TEXTURE);
    this.x1b_1.texParameteri(this.x1b_1.TEXTURE_2D, this.x1b_1.TEXTURE_COMPARE_FUNC, this.x1b_1.LEQUAL);
    this.h1c_1 = this.x1b_1.createFramebuffer();
    this.x1b_1.bindFramebuffer(this.x1b_1.FRAMEBUFFER, this.h1c_1);
    this.x1b_1.framebufferTexture2D(this.x1b_1.FRAMEBUFFER, this.x1b_1.DEPTH_ATTACHMENT, this.x1b_1.TEXTURE_2D, this.g1c_1, 0);
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = [this.x1b_1.NONE];
    this.x1b_1.drawBuffers(tmp$ret$0);
    this.x1b_1.readBuffer(this.x1b_1.NONE);
    this.x1b_1.bindFramebuffer(this.x1b_1.FRAMEBUFFER, null);
  };
  protoOf(WebGpu).jx = function () {
    this.x1b_1.activeTexture(this.x1b_1.TEXTURE0);
    this.x1b_1.bindTexture(this.x1b_1.TEXTURE_2D, null);
    this.x1b_1.bindFramebuffer(this.x1b_1.FRAMEBUFFER, this.h1c_1);
    this.x1b_1.viewport(0, 0, this.i1c_1, this.i1c_1);
    this.x1b_1.depthMask(true);
    this.x1b_1.clear(this.x1b_1.DEPTH_BUFFER_BIT);
  };
  protoOf(WebGpu).kx = function (width, height, r, g, b) {
    this.x1b_1.bindFramebuffer(this.x1b_1.FRAMEBUFFER, null);
    this.x1b_1.viewport(0, 0, width, height);
    this.x1b_1.depthMask(true);
    if (this.f1c_1 < 1.0)
      this.x1b_1.clearColor(0.0, 0.0, 0.0, 0.0);
    else
      this.x1b_1.clearColor(r, g, b, 1.0);
    this.x1b_1.clear(16640);
  };
  protoOf(WebGpu).lx = function (depthTest, depthWrite, blend, cull) {
    switch_0(this, this.x1b_1.DEPTH_TEST, depthTest);
    this.x1b_1.depthMask(depthWrite);
    switch_0(this, this.x1b_1.BLEND, !blend.equals(Blend_NONE_getInstance()));
    this.x1b_1.blendFuncSeparate(blend.equals(Blend_PREMULTIPLIED_getInstance()) ? this.x1b_1.ONE : this.x1b_1.SRC_ALPHA, this.x1b_1.ONE_MINUS_SRC_ALPHA, this.x1b_1.ONE, this.x1b_1.ONE_MINUS_SRC_ALPHA);
    switch_0(this, this.x1b_1.CULL_FACE, !cull.equals(Cull_NONE_getInstance()));
    this.x1b_1.cullFace(cull.equals(Cull_FRONT_getInstance()) ? this.x1b_1.FRONT : this.x1b_1.BACK);
  };
  protoOf(WebGpu).mx = function () {
    this.x1b_1.activeTexture(this.x1b_1.TEXTURE0);
    this.x1b_1.bindTexture(this.x1b_1.TEXTURE_2D, this.g1c_1);
  };
  protoOf(WebGpu).nx = function () {
    this.x1b_1.activeTexture(this.x1b_1.TEXTURE0);
    this.x1b_1.bindTexture(this.x1b_1.TEXTURE_2D, this.j1c_1);
  };
  protoOf(WebGpu).ox = function (name, mirror) {
    var t = this.x1b_1.createTexture();
    this.k1c_1.f(t);
    var id = this.k1c_1.j() - 1 | 0;
    var side = mirror ? this.x1b_1.MIRRORED_REPEAT : this.x1b_1.CLAMP_TO_EDGE;
    var ready = this.z1b_1.o1(name);
    if (ready != null) {
      image$fill(this, id, t, side, ready);
    } else {
      this.x1b_1.activeTexture(this.x1b_1.TEXTURE1);
      this.x1b_1.bindTexture(this.x1b_1.TEXTURE_2D, t);
      this.x1b_1.texImage2D(this.x1b_1.TEXTURE_2D, 0, this.x1b_1.RGBA, 1, 1, 0, this.x1b_1.RGBA, this.x1b_1.UNSIGNED_BYTE, new Uint8Array([200, 200, 205, 90]));
      filter(this, this.x1b_1.LINEAR, this.x1b_1.LINEAR, side);
      image$ask(name, this, id, t, side, 0);
    }
    return id;
  };
  protoOf(WebGpu).qx = function (width, height) {
    var t = this.x1b_1.createTexture();
    this.k1c_1.f(t);
    this.x1b_1.activeTexture(this.x1b_1.TEXTURE1);
    this.x1b_1.bindTexture(this.x1b_1.TEXTURE_2D, t);
    this.x1b_1.texStorage2D(this.x1b_1.TEXTURE_2D, 1, this.x1b_1.RGBA16F, width, height);
    filter(this, this.x1b_1.LINEAR, this.x1b_1.LINEAR, this.x1b_1.CLAMP_TO_EDGE);
    return this.k1c_1.j() - 1 | 0;
  };
  protoOf(WebGpu).rx = function (texture, width, height, data) {
    this.sx(texture, 1);
    this.x1b_1.texSubImage2D(this.x1b_1.TEXTURE_2D, 0, 0, 0, width, height, this.x1b_1.RGBA, this.x1b_1.FLOAT, data);
  };
  protoOf(WebGpu).sx = function (texture, unit) {
    this.x1b_1.activeTexture(this.x1b_1.TEXTURE0 + unit);
    this.x1b_1.bindTexture(this.x1b_1.TEXTURE_2D, this.k1c_1.o(texture));
  };
  protoOf(WebGpu).tx = function (texture) {
    this.x1b_1.deleteTexture(this.k1c_1.o(texture));
    this.k1c_1.r(texture, null);
  };
  //region block: post-declaration
  protoOf(InternalHashMap).j4 = containsAllEntries;
  protoOf(ValueTimeMark).x9 = compareTo;
  protoOf(WebGpu).px = image$default;
  //endregion
  //region block: init
  Companion_instance_0 = new Companion_0();
  Unit_instance = new Unit();
  _stableSortingIsSupported = null;
  Companion_instance_3 = new Companion_3();
  DateNowTimeSource_instance = new DateNowTimeSource();
  Companion_instance_4 = new Companion_4();
  Companion_instance_5 = new Companion_5();
  Companion_instance_6 = new Companion_6();
  EmptyIterator_instance = new EmptyIterator();
  NaturalOrderComparator_instance = new NaturalOrderComparator();
  Companion_instance_9 = new Companion_9();
  Monotonic_instance = new Monotonic();
  UNINITIALIZED_VALUE_instance = new UNINITIALIZED_VALUE();
  Companion_instance_12 = new Companion_12();
  Pace_instance = new Pace();
  Companion_instance_13 = new Companion_13();
  Glyphs_instance = new Glyphs();
  Companion_instance_14 = new Companion_14();
  M4_instance = new M4();
  Bots_instance = new Bots();
  Companion_instance_17 = new Companion_17();
  Yard_instance = new Yard();
  Companion_instance_19 = new Companion_19();
  Pack_instance = new Pack();
  Companion_instance_20 = new Companion_20();
  Companion_instance_21 = new Companion_21();
  PitBots_instance = new PitBots();
  Companion_instance_22 = new Companion_22();
  Companion_instance_23 = new Companion_23();
  Companion_instance_25 = new Companion_25();
  Companion_instance_26 = new Companion_26();
  Companion_instance_27 = new Companion_27();
  Companion_instance_28 = new Companion_28();
  Ease_instance = new Ease();
  //endregion
  mainWrapper();
  return _;
}));

//# sourceMappingURL=SandBusBeach-web.js.map
