import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:meet_halfway/domain.dart';
import 'package:meet_halfway/local_ai.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  const channel = MethodChannel('app.meethalfway/firebase-local');
  late LocalAI ai;
  late Experience data;
  late List<MethodCall> calls;
  late Future<Json> Function() response;

  setUp(() {
    data = Experience.fromJson(
      jsonDecode(File('../shared/experience.json').readAsStringSync()) as Json,
    );
    ai = LocalAI()..useFirebase = true;
    calls = [];
    response = () async => data.defaultCard.copyWith(maxSpend: 20).toJson();
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
        .setMockMethodCallHandler(channel, (call) async {
          calls.add(call);
          return switch (call.method) {
            'status' => {'available': true, 'ready': true},
            'generate' => {'text': jsonEncode(await response())},
            _ => <String, dynamic>{},
          };
        });
  });
  tearDown(() => ai.dispose());

  test(
    'local draft returns a validated review card and a device receipt',
    () async {
      final (card, receipt) = await ai.draft(
        'PRIVATE_NOTE_729: under twenty dollars',
        data.defaultCard,
        data,
      );
      expect(card.maxSpend, 20);
      expect(receipt.local, isTrue);
      expect(receipt.model, contains('Firebase AI Logic'));
      expect(jsonEncode(card.toJson()), isNot(contains('PRIVATE_NOTE_729')));
      expect(calls.map((c) => c.method), ['status', 'generate']);
      expect(ai.working, isFalse);
    },
  );

  test('blank and oversized notes never reach the model', () async {
    await expectLater(
      ai.draft(' ', data.defaultCard, data),
      throwsFormatException,
    );
    await expectLater(
      ai.draft('x' * 2001, data.defaultCard, data),
      throwsFormatException,
    );
    expect(calls.where((c) => c.method == 'generate'), isEmpty);
  });

  test(
    'private fields in model output are rejected without another provider call',
    () async {
      response = () async => {
        ...data.defaultCard.toJson(),
        'privateNote': 'must not share',
      };
      await expectLater(
        ai.draft('test note', data.defaultCard, data),
        throwsFormatException,
      );
      expect(calls.where((c) => c.method == 'generate'), hasLength(1));
      expect(ai.working, isFalse);
    },
  );

  test('cancelled generation cannot become an approved draft', () async {
    final pending = Completer<Json>();
    final started = Completer<void>();
    response = () {
      started.complete();
      return pending.future;
    };
    final draft = ai.draft('test note', data.defaultCard, data);
    await started.future;
    await ai.cancel();
    pending.complete(data.defaultCard.toJson());
    await expectLater(draft, throwsStateError);
    expect(calls.any((c) => c.method == 'cancel'), isTrue);
    expect(ai.working, isFalse);
  });
}
