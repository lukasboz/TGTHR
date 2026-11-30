import 'package:flutter/services.dart';

import 'domain.dart';

const _channel = MethodChannel('app.meethalfway/firebase-local');

Future<Json> firebaseLocalCall(
  String operation, [
  Json arguments = const {},
]) async => Map<String, dynamic>.from(
  await _channel.invokeMapMethod<String, dynamic>(operation, arguments) ?? {},
);
