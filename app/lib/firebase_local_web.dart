import 'dart:convert';
import 'dart:js_interop';

import 'domain.dart';

@JS('meetFirebaseLocal')
external JSPromise<JSString> _call(JSString operation, JSString arguments);

Future<Json> firebaseLocalCall(
  String operation, [
  Json arguments = const {},
]) async => jsonDecode(
  (await _call(operation.toJS, jsonEncode(arguments).toJS).toDart).toDart,
) as Json;
